import { randomInt } from "node:crypto";
import { prisma } from "@/lib/prisma";
import {
  CONFIG_RULETA_POR_DEFECTO,
  esPremio,
  sortearResultado,
  type ConfigRuleta,
  type PremioClave,
  type ResultadoGiro,
} from "@/lib/ruleta";

const CLAVE_CONFIG = "ruleta_config";
const CLAVE_DECORACION = "decoracion_navidena";

/* ─── Configuración (tabla `ajustes`) ─────────────────────────────────────── */

export async function getConfigRuleta(): Promise<ConfigRuleta> {
  const fila = await prisma.ajuste.findUnique({ where: { clave: CLAVE_CONFIG } });
  if (!fila) return CONFIG_RULETA_POR_DEFECTO;
  try {
    return { ...CONFIG_RULETA_POR_DEFECTO, ...(JSON.parse(fila.valor) as Partial<ConfigRuleta>) };
  } catch {
    return CONFIG_RULETA_POR_DEFECTO;
  }
}

export async function guardarConfigRuleta(config: ConfigRuleta) {
  const porcentajes = [config.envioGratis, config.descuento15, config.descuento5, config.incremento];
  if (porcentajes.some((n) => !Number.isFinite(n) || n < 0 || n > 100)) {
    throw new Error("Las probabilidades van de 0 a 100.");
  }
  if (config.envioGratis + config.descuento15 + config.descuento5 > 100) {
    throw new Error("La suma de los premios del primer giro no puede pasar de 100 %.");
  }
  if (!Number.isInteger(config.maxGiros) || config.maxGiros < 1 || config.maxGiros > 10) {
    throw new Error("Los giros por cupón van de 1 a 10.");
  }
  const valor = JSON.stringify(config);
  await prisma.ajuste.upsert({
    where: { clave: CLAVE_CONFIG },
    update: { valor },
    create: { clave: CLAVE_CONFIG, valor },
  });
}

/** Copos de nieve en el sitio público. Encendidos si nunca se configuró. */
export async function getDecoracionNavidena(): Promise<boolean> {
  const fila = await prisma.ajuste.findUnique({ where: { clave: CLAVE_DECORACION } });
  return fila ? fila.valor === "true" : true;
}

export async function guardarDecoracionNavidena(activa: boolean) {
  const valor = activa ? "true" : "false";
  await prisma.ajuste.upsert({
    where: { clave: CLAVE_DECORACION },
    update: { valor },
    create: { clave: CLAVE_DECORACION, valor },
  });
}

/* ─── Cupones ─────────────────────────────────────────────────────────────── */

// Sin 0/O, 1/I/L para que el cliente no se equivoque al escribirlo.
const ALFABETO = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

function bloque(n: number) {
  let s = "";
  for (let i = 0; i < n; i++) s += ALFABETO[randomInt(ALFABETO.length)];
  return s;
}

export function normalizarCodigo(codigo: string) {
  return codigo.trim().toUpperCase().replace(/\s+/g, "");
}

export interface NuevoCuponInput {
  clienteNombre: string;
  clienteTelefono: string | null;
  nota: string | null;
}

export async function generarCupon(input: NuevoCuponInput, creadoPor: string | null) {
  if (!input.clienteNombre.trim()) throw new Error("Escribe a qué cliente le das el cupón.");
  for (let intento = 0; intento < 5; intento++) {
    const codigo = `CDI-${bloque(4)}-${bloque(4)}`;
    const existe = await prisma.cuponRuleta.findUnique({ where: { codigo }, select: { id: true } });
    if (existe) continue;
    return prisma.cuponRuleta.create({
      data: {
        codigo,
        cliente_nombre: input.clienteNombre.trim(),
        cliente_telefono: input.clienteTelefono?.trim() || null,
        nota: input.nota?.trim() || null,
        creado_por: creadoPor,
      },
    });
  }
  throw new Error("No se pudo generar un código único. Intenta de nuevo.");
}

export type EstadoCupon = "Sin usar" | "En juego" | "Con premio" | "Canjeado" | "Sin premio" | "Anulado";

export async function getCupones() {
  const [filas, config] = await Promise.all([
    prisma.cuponRuleta.findMany({
      orderBy: { creado_en: "desc" },
      include: {
        giros: { orderBy: { numero: "asc" }, select: { numero: true, resultado: true, creado_en: true } },
        pedido: { select: { codigo: true } },
      },
    }),
    getConfigRuleta(),
  ]);

  return filas.map((c) => {
    let estado: EstadoCupon;
    if (c.anulado) estado = "Anulado";
    else if (c.canjeado_en) estado = "Canjeado";
    else if (c.premio) estado = "Con premio";
    else if (c.giros.length === 0) estado = "Sin usar";
    else if (c.giros.length >= config.maxGiros) estado = "Sin premio";
    else estado = "En juego";

    return {
      id: c.id,
      codigo: c.codigo,
      clienteNombre: c.cliente_nombre,
      clienteTelefono: c.cliente_telefono,
      nota: c.nota,
      creadoPor: c.creado_por,
      creadoEn: c.creado_en.toISOString(),
      premio: esPremio(c.premio) ? c.premio : null,
      canjeadoEn: c.canjeado_en?.toISOString() ?? null,
      pedidoCodigo: c.pedido?.codigo ?? null,
      estado,
      giros: c.giros.map((g) => ({ numero: g.numero, resultado: g.resultado as ResultadoGiro })),
    };
  });
}

export type CuponAdmin = Awaited<ReturnType<typeof getCupones>>[number];

export async function anularCupon(id: string, anulado: boolean) {
  await prisma.cuponRuleta.update({ where: { id }, data: { anulado } });
}

/* ─── Lado del cliente: validar y girar ───────────────────────────────────── */

export type EstadoCuponPublico =
  | { ok: false; motivo: "no_existe" | "anulado" | "canjeado" | "agotado" }
  | { ok: true; girosHechos: number; maxGiros: number; premio: PremioClave | null };

export async function consultarCupon(codigoCrudo: string): Promise<EstadoCuponPublico> {
  const codigo = normalizarCodigo(codigoCrudo);
  if (!codigo) return { ok: false, motivo: "no_existe" };
  const [cupon, config] = await Promise.all([
    prisma.cuponRuleta.findUnique({
      where: { codigo },
      include: { _count: { select: { giros: true } } },
    }),
    getConfigRuleta(),
  ]);
  if (!cupon) return { ok: false, motivo: "no_existe" };
  if (cupon.anulado) return { ok: false, motivo: "anulado" };
  if (cupon.canjeado_en) return { ok: false, motivo: "canjeado" };
  const premio = esPremio(cupon.premio) ? cupon.premio : null;
  if (!premio && cupon._count.giros >= config.maxGiros) return { ok: false, motivo: "agotado" };
  return { ok: true, girosHechos: cupon._count.giros, maxGiros: config.maxGiros, premio };
}

export type ResultadoGiroPublico =
  | { ok: false; motivo: "no_existe" | "anulado" | "canjeado" | "agotado" | "ya_gano" | "inactiva" }
  | { ok: true; resultado: ResultadoGiro; numeroGiro: number; girosRestantes: number };

/** Hace un giro en el servidor (el resultado nunca lo decide el navegador). */
export async function girarRuleta(codigoCrudo: string): Promise<ResultadoGiroPublico> {
  const codigo = normalizarCodigo(codigoCrudo);
  const config = await getConfigRuleta();
  if (!config.activa) return { ok: false, motivo: "inactiva" };

  return prisma.$transaction(async (tx) => {
    const cupon = await tx.cuponRuleta.findUnique({
      where: { codigo },
      include: { _count: { select: { giros: true } } },
    });
    if (!cupon) return { ok: false, motivo: "no_existe" } as const;
    if (cupon.anulado) return { ok: false, motivo: "anulado" } as const;
    if (cupon.canjeado_en) return { ok: false, motivo: "canjeado" } as const;
    if (cupon.premio) return { ok: false, motivo: "ya_gano" } as const;
    if (cupon._count.giros >= config.maxGiros) return { ok: false, motivo: "agotado" } as const;

    const numeroGiro = cupon._count.giros + 1;
    const resultado = sortearResultado(config, numeroGiro, randomInt(1_000_000) / 1_000_000);

    // La restricción única (cupon_id, numero) evita dos giros simultáneos con el mismo número.
    // Si en el último giro sale "reintentar", el cupón queda sin premio.
    await tx.giroRuleta.create({ data: { cupon_id: cupon.id, numero: numeroGiro, resultado } });
    if (resultado !== "reintentar") {
      await tx.cuponRuleta.update({ where: { id: cupon.id }, data: { premio: resultado } });
    }

    return {
      ok: true,
      resultado,
      numeroGiro,
      girosRestantes: resultado === "reintentar" ? config.maxGiros - numeroGiro : 0,
    } as const;
  });
}

/** Premio vigente del cupón guardado en la cookie (para mostrarlo en el carrito y el checkout). */
export async function getPremioVigente(codigoCrudo: string | undefined | null) {
  if (!codigoCrudo) return null;
  const cupon = await prisma.cuponRuleta.findUnique({
    where: { codigo: normalizarCodigo(codigoCrudo) },
    select: { codigo: true, premio: true, canjeado_en: true, anulado: true },
  });
  if (!cupon || cupon.anulado || cupon.canjeado_en || !esPremio(cupon.premio)) return null;
  return { codigo: cupon.codigo, premio: cupon.premio };
}

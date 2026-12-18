import { prisma } from "@/lib/prisma";
import { toDecimalNumber } from "@/lib/data/decimal";
import {
  ESTADOS_PEDIDO_ACCESORIO,
  esCategoriaValida,
  type EstadoPedidoAccesorio,
} from "@/data/accesorios";
import { PREMIOS, type PremioClave } from "@/lib/ruleta";

/* ─── Catálogo público ────────────────────────────────────────────────────── */

export interface AccesorioPublico {
  id: string;
  numero: number;
  slug: string;
  nombre: string;
  categoria: string;
  precio: number;
  marca: string | null;
  estado: string | null;
  descripcion: string | null;
  fotos: string[];
  /** null = sin control de stock. */
  stock: number | null;
  agotado: boolean;
}

type FilaAccesorio = {
  id: string;
  numero: number;
  slug: string;
  nombre: string;
  categoria: string;
  precio: unknown;
  marca: string | null;
  estado: string | null;
  descripcion: string | null;
  fotos: string[];
  stock: number | null;
};

function toPublico(a: FilaAccesorio): AccesorioPublico {
  return {
    id: a.id,
    numero: a.numero,
    slug: a.slug,
    nombre: a.nombre,
    categoria: a.categoria,
    precio: toDecimalNumber(a.precio),
    marca: a.marca,
    estado: a.estado,
    descripcion: a.descripcion,
    fotos: a.fotos,
    stock: a.stock,
    agotado: a.stock !== null && a.stock <= 0,
  };
}

export async function getAccesoriosPublicos(): Promise<AccesorioPublico[]> {
  const filas = await prisma.accesorio.findMany({
    where: { activo: true },
    orderBy: { numero: "asc" },
  });
  return filas.map(toPublico);
}

export async function getAccesorioPorSlug(slug: string): Promise<AccesorioPublico | null> {
  const fila = await prisma.accesorio.findFirst({ where: { slug, activo: true } });
  return fila ? toPublico(fila) : null;
}

/** Otros productos de la misma categoría para "También te puede interesar". */
export async function getAccesoriosRelacionados(
  categoria: string,
  excluirId: string,
  limite = 5
): Promise<AccesorioPublico[]> {
  const filas = await prisma.accesorio.findMany({
    where: { activo: true, categoria, id: { not: excluirId } },
    orderBy: { numero: "asc" },
    take: limite,
  });
  return filas.map(toPublico);
}

/** Total de productos visibles y el precio más bajo (para la portada y el banner). */
export async function getResumenAccesorios(): Promise<{ total: number; precioMinimo: number }> {
  const [total, minimo] = await Promise.all([
    prisma.accesorio.count({ where: { activo: true } }),
    prisma.accesorio.aggregate({ where: { activo: true }, _min: { precio: true } }),
  ]);
  return { total, precioMinimo: toDecimalNumber(minimo._min.precio ?? 0) };
}

/* ─── Administración del catálogo ─────────────────────────────────────────── */

export interface AccesorioInput {
  numero: number;
  nombre: string;
  categoria: string;
  precio: number;
  marca: string | null;
  estado: string | null;
  descripcion: string | null;
  fotos: string[];
  stock: number | null;
  activo: boolean;
}

export async function getAccesoriosAdmin() {
  const filas = await prisma.accesorio.findMany({
    orderBy: { numero: "asc" },
    include: { _count: { select: { pedido_detalles: true } } },
  });
  return filas.map((a) => ({
    ...toPublico(a),
    activo: a.activo,
    pedidos: a._count.pedido_detalles,
  }));
}

export type AccesorioAdmin = Awaited<ReturnType<typeof getAccesoriosAdmin>>[number];

function slugify(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .split("-")
    .slice(0, 8)
    .join("-");
}

function validar(input: AccesorioInput) {
  if (!input.nombre.trim()) throw new Error("El nombre es obligatorio.");
  if (!esCategoriaValida(input.categoria)) throw new Error("Elige una categoría válida.");
  if (!Number.isFinite(input.precio) || input.precio <= 0) {
    throw new Error("El precio debe ser mayor a 0.");
  }
  if (!Number.isInteger(input.numero) || input.numero <= 0) {
    throw new Error("El número de catálogo debe ser un entero mayor a 0.");
  }
  if (input.stock !== null && (!Number.isInteger(input.stock) || input.stock < 0)) {
    throw new Error("El stock debe ser un entero de 0 en adelante, o vacío.");
  }
}

function datos(input: AccesorioInput) {
  const limpio = (v: string | null) => (v && v.trim() ? v.trim() : null);
  return {
    numero: input.numero,
    nombre: input.nombre.trim(),
    categoria: input.categoria,
    precio: input.precio,
    marca: limpio(input.marca),
    estado: limpio(input.estado),
    descripcion: limpio(input.descripcion),
    fotos: input.fotos.filter(Boolean),
    stock: input.stock,
    activo: input.activo,
  };
}

async function slugLibre(nombre: string, numero: number, excluirId?: string) {
  const base = slugify(nombre) || `accesorio-${numero}`;
  const ocupado = await prisma.accesorio.findFirst({
    where: { slug: base, ...(excluirId ? { id: { not: excluirId } } : {}) },
    select: { id: true },
  });
  return ocupado ? `${base}-${numero}` : base;
}

async function verificarNumeroLibre(numero: number, excluirId?: string) {
  const ocupado = await prisma.accesorio.findFirst({
    where: { numero, ...(excluirId ? { id: { not: excluirId } } : {}) },
    select: { nombre: true },
  });
  if (ocupado) throw new Error(`El número ${numero} ya lo usa "${ocupado.nombre}".`);
}

export async function siguienteNumeroAccesorio() {
  const max = await prisma.accesorio.aggregate({ _max: { numero: true } });
  return (max._max.numero ?? 0) + 1;
}

export async function crearAccesorio(input: AccesorioInput) {
  validar(input);
  await verificarNumeroLibre(input.numero);
  const slug = await slugLibre(input.nombre, input.numero);
  await prisma.accesorio.create({ data: { ...datos(input), slug } });
}

export async function actualizarAccesorio(id: string, input: AccesorioInput) {
  validar(input);
  await verificarNumeroLibre(input.numero, id);
  // El slug (la URL de la ficha) no cambia al editar, para no romper enlaces compartidos.
  await prisma.accesorio.update({ where: { id }, data: datos(input) });
}

/** Si el producto ya tiene pedidos se oculta en vez de borrarse (el historial lo necesita). */
export async function eliminarAccesorio(id: string): Promise<"eliminado" | "ocultado"> {
  const pedidos = await prisma.pedidoAccesorioDetalle.count({ where: { accesorio_id: id } });
  if (pedidos > 0) {
    await prisma.accesorio.update({ where: { id }, data: { activo: false } });
    return "ocultado";
  }
  await prisma.accesorio.delete({ where: { id } });
  return "eliminado";
}

/* ─── Pedidos ─────────────────────────────────────────────────────────────── */

// Los estados viven en "@/data/accesorios" para que el panel (cliente) los use.
export { ESTADOS_PEDIDO_ACCESORIO, type EstadoPedidoAccesorio };

export type TipoEntrega = "recojo" | "envio";

export interface CrearPedidoAccesoriosInput {
  cliente: {
    nombre: string;
    telefono: string;
    email?: string;
    direccion?: string;
    ciudad?: string;
  };
  entrega: TipoEntrega;
  lineas: { accesorioId: string; cantidad: number }[];
  /** Código del cupón de la ruleta guardado en la cookie, si lo hay. */
  codigoCupon?: string | null;
}

export interface ResultadoPedidoAccesorios {
  codigo: string;
  subtotal: number;
  descuento: number;
  total: number;
  envioGratis: boolean;
  premio: PremioClave | null;
  lineas: { nombre: string; cantidad: number; precio: number }[];
}

const redondear = (n: number) => Math.round(n * 100) / 100;

/** Descuento y envío gratis que da un premio sobre un subtotal. */
export function aplicarPremio(premio: PremioClave | null, subtotal: number, entrega: TipoEntrega) {
  if (!premio) return { descuento: 0, envioGratis: false, aplica: false };
  const info = PREMIOS[premio];
  if (info.tipo === "envio") {
    // El envío gratis solo sirve si se envía; si recoge en el stand, el cupón se guarda.
    return { descuento: 0, envioGratis: entrega === "envio", aplica: entrega === "envio" };
  }
  return { descuento: redondear((subtotal * info.porcentaje) / 100), envioGratis: false, aplica: true };
}

export async function crearPedidoAccesorios(
  input: CrearPedidoAccesoriosInput
): Promise<ResultadoPedidoAccesorios> {
  const lineasValidas = input.lineas.filter((l) => Number.isInteger(l.cantidad) && l.cantidad > 0);
  if (lineasValidas.length === 0) throw new Error("El carrito está vacío.");

  return prisma.$transaction(async (tx) => {
    // Precios y nombres salen SIEMPRE de la base, nunca del navegador.
    const productos = await tx.accesorio.findMany({
      where: { id: { in: lineasValidas.map((l) => l.accesorioId) }, activo: true },
    });
    const porId = new Map(productos.map((p) => [p.id, p]));

    const detalle = lineasValidas.map((l) => {
      const p = porId.get(l.accesorioId);
      if (!p) throw new Error("Uno de los productos ya no está disponible. Revisa tu carrito.");
      return { producto: p, cantidad: l.cantidad, precio: toDecimalNumber(p.precio) };
    });

    // Descontar stock solo de los productos que lo controlan, sin quedar en negativo.
    for (const d of detalle) {
      if (d.producto.stock === null) continue;
      const r = await tx.accesorio.updateMany({
        where: { id: d.producto.id, stock: { gte: d.cantidad } },
        data: { stock: { decrement: d.cantidad } },
      });
      if (r.count === 0) {
        throw new Error(`No hay stock suficiente de "${d.producto.nombre}".`);
      }
    }

    const subtotal = redondear(detalle.reduce((acc, d) => acc + d.precio * d.cantidad, 0));

    // Premio de la ruleta: válido si el cupón tiene premio, no se canjeó y no está anulado.
    let cuponId: string | null = null;
    let premio: PremioClave | null = null;
    let descuento = 0;
    let envioGratis = false;
    if (input.codigoCupon) {
      const cupon = await tx.cuponRuleta.findUnique({ where: { codigo: input.codigoCupon } });
      if (cupon && cupon.premio && !cupon.canjeado_en && !cupon.anulado && cupon.premio in PREMIOS) {
        const resultado = aplicarPremio(cupon.premio as PremioClave, subtotal, input.entrega);
        if (resultado.aplica) {
          const canje = await tx.cuponRuleta.updateMany({
            where: { id: cupon.id, canjeado_en: null },
            data: { canjeado_en: new Date() },
          });
          if (canje.count === 1) {
            cuponId = cupon.id;
            premio = cupon.premio as PremioClave;
            descuento = resultado.descuento;
            envioGratis = resultado.envioGratis;
          }
        }
      }
    }

    const datosCliente = {
      nombre: input.cliente.nombre,
      telefono: input.cliente.telefono,
      direccion: input.cliente.direccion,
      ciudad: input.cliente.ciudad,
    };
    const cliente = input.cliente.email
      ? await tx.cliente.upsert({
          where: { email: input.cliente.email },
          update: datosCliente,
          create: { ...datosCliente, email: input.cliente.email },
        })
      : await tx.cliente.create({ data: datosCliente });

    const conteo = await tx.pedidoAccesorio.count();
    const codigo = `ACC-${10001 + conteo}`;
    const total = redondear(subtotal - descuento);

    await tx.pedidoAccesorio.create({
      data: {
        codigo,
        cliente_id: cliente.id,
        entrega: input.entrega,
        subtotal,
        descuento,
        total,
        envio_gratis: envioGratis,
        cupon_id: cuponId,
        detalles: {
          create: detalle.map((d) => ({
            accesorio_id: d.producto.id,
            nombre: d.producto.nombre,
            cantidad: d.cantidad,
            precio_unitario: d.precio,
          })),
        },
      },
    });

    return {
      codigo,
      subtotal,
      descuento,
      total,
      envioGratis,
      premio,
      lineas: detalle.map((d) => ({ nombre: d.producto.nombre, cantidad: d.cantidad, precio: d.precio })),
    };
  });
}

export async function getPedidosAccesorios() {
  const filas = await prisma.pedidoAccesorio.findMany({
    orderBy: { fecha_creacion: "desc" },
    include: {
      cliente: { select: { nombre: true, telefono: true, email: true, direccion: true, ciudad: true } },
      detalles: { select: { nombre: true, cantidad: true, precio_unitario: true } },
      cupon: { select: { codigo: true, premio: true } },
    },
  });
  return filas.map((p) => ({
    id: p.id,
    codigo: p.codigo,
    fecha: p.fecha_creacion.toISOString(),
    estado: p.estado as EstadoPedidoAccesorio,
    entrega: p.entrega as TipoEntrega,
    subtotal: toDecimalNumber(p.subtotal),
    descuento: toDecimalNumber(p.descuento),
    total: toDecimalNumber(p.total),
    envioGratis: p.envio_gratis,
    cliente: p.cliente,
    cupon: p.cupon ? { codigo: p.cupon.codigo, premio: p.cupon.premio as PremioClave | null } : null,
    detalles: p.detalles.map((d) => ({
      nombre: d.nombre,
      cantidad: d.cantidad,
      precio: toDecimalNumber(d.precio_unitario),
    })),
  }));
}

export type PedidoAccesorioAdmin = Awaited<ReturnType<typeof getPedidosAccesorios>>[number];

export async function actualizarEstadoPedidoAccesorio(id: string, nuevo: EstadoPedidoAccesorio) {
  if (!ESTADOS_PEDIDO_ACCESORIO.includes(nuevo)) throw new Error("Estado no válido.");

  await prisma.$transaction(async (tx) => {
    const pedido = await tx.pedidoAccesorio.findUniqueOrThrow({
      where: { id },
      include: { detalles: { include: { accesorio: { select: { stock: true, nombre: true } } } } },
    });
    if (pedido.estado === nuevo) return;

    const entrandoACancelado = nuevo === "Cancelado";
    const saliendoDeCancelado = pedido.estado === "Cancelado";

    if (entrandoACancelado) {
      // Devuelve el stock y libera el cupón para que el cliente lo use en otra compra.
      for (const d of pedido.detalles) {
        if (d.accesorio.stock === null) continue;
        await tx.accesorio.update({
          where: { id: d.accesorio_id },
          data: { stock: { increment: d.cantidad } },
        });
      }
      if (pedido.cupon_id) {
        await tx.cuponRuleta.update({ where: { id: pedido.cupon_id }, data: { canjeado_en: null } });
        await tx.pedidoAccesorio.update({ where: { id }, data: { cupon_id: null } });
      }
    } else if (saliendoDeCancelado) {
      for (const d of pedido.detalles) {
        if (d.accesorio.stock === null) continue;
        const r = await tx.accesorio.updateMany({
          where: { id: d.accesorio_id, stock: { gte: d.cantidad } },
          data: { stock: { decrement: d.cantidad } },
        });
        if (r.count === 0) {
          throw new Error(`No hay stock suficiente de "${d.accesorio.nombre}" para reactivar el pedido.`);
        }
      }
    }

    await tx.pedidoAccesorio.update({ where: { id }, data: { estado: nuevo } });
  });
}

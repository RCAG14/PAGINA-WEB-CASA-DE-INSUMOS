"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import {
  consultarCupon,
  girarRuleta,
  normalizarCodigo,
  type EstadoCuponPublico,
  type ResultadoGiroPublico,
} from "@/lib/data/ruleta";
import {
  crearPedidoAccesorios,
  type ResultadoPedidoAccesorios,
  type TipoEntrega,
} from "@/lib/data/accesorios";
import { COOKIE_CUPON } from "@/lib/ruleta";

const SESENTA_DIAS = 60 * 60 * 24 * 60;

async function guardarCookieCupon(codigo: string) {
  const store = await cookies();
  store.set(COOKIE_CUPON, codigo, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESENTA_DIAS,
  });
}

/** Valida el cupón que escribió el cliente y, si sirve, lo recuerda en una cookie. */
export async function validarCuponAction(codigo: string): Promise<EstadoCuponPublico> {
  const estado = await consultarCupon(codigo);
  if (estado.ok) await guardarCookieCupon(normalizarCodigo(codigo));
  return estado;
}

/** Gira la ruleta con el cupón de la cookie. El resultado lo decide el servidor. */
export async function girarRuletaAction(): Promise<ResultadoGiroPublico> {
  const store = await cookies();
  const codigo = store.get(COOKIE_CUPON)?.value;
  if (!codigo) return { ok: false, motivo: "no_existe" };
  const resultado = await girarRuleta(codigo);
  revalidatePath("/accesorios", "layout");
  return resultado;
}

export interface ConfirmarPedidoAccesoriosInput {
  nombre: string;
  telefono: string;
  email: string;
  ciudad: string;
  direccion: string;
  entrega: TipoEntrega;
  lineas: { accesorioId: string; cantidad: number }[];
}

export async function confirmarPedidoAccesoriosAction(
  input: ConfirmarPedidoAccesoriosInput
): Promise<{ ok: true; pedido: ResultadoPedidoAccesorios } | { ok: false; error: string }> {
  const nombre = input.nombre.trim();
  const telefono = input.telefono.trim();
  if (!nombre || nombre.length > 120 || !/^\+?\d{7,15}$/.test(telefono.replace(/[\s-]/g, ""))) {
    return { ok: false, error: "Revisa tu nombre y tu número de celular." };
  }
  if (input.entrega !== "recojo" && input.entrega !== "envio") {
    return { ok: false, error: "Elige cómo quieres recibir tu pedido." };
  }
  if (input.entrega === "envio" && (!input.direccion.trim() || !input.ciudad.trim())) {
    return { ok: false, error: "Para el envío necesitamos tu ciudad y dirección." };
  }
  if (input.lineas.length === 0 || input.lineas.length > 100) {
    return { ok: false, error: "Tu carrito está vacío." };
  }

  const store = await cookies();
  const codigoCupon = store.get(COOKIE_CUPON)?.value ?? null;

  try {
    const pedido = await crearPedidoAccesorios({
      cliente: {
        nombre,
        telefono,
        email: input.email.trim() || undefined,
        ciudad: input.ciudad.trim() || undefined,
        direccion: input.direccion.trim() || undefined,
      },
      entrega: input.entrega,
      lineas: input.lineas,
      codigoCupon,
    });
    // El premio ya se usó: se olvida el cupón para no mostrarlo de nuevo.
    if (pedido.premio) store.delete(COOKIE_CUPON);
    revalidatePath("/accesorios", "layout");
    revalidatePath("/admin/accesorios", "layout");
    return { ok: true, pedido };
  } catch (err) {
    const mensaje = err instanceof Error ? err.message : "";
    // Solo se muestran al cliente los mensajes pensados para él (stock, producto no disponible).
    const visible = /stock|disponible|carrito/i.test(mensaje);
    return { ok: false, error: visible ? mensaje : "No pudimos registrar tu pedido. Intenta de nuevo." };
  }
}

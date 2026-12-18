"use server";

import { revalidatePath } from "next/cache";
import { verifyJefe } from "@/lib/auth/dal";
import {
  actualizarAccesorio,
  actualizarEstadoPedidoAccesorio,
  crearAccesorio,
  eliminarAccesorio,
  type AccesorioInput,
  type EstadoPedidoAccesorio,
} from "@/lib/data/accesorios";
import {
  anularCupon,
  generarCupon,
  guardarConfigRuleta,
  guardarDecoracionNavidena,
  type NuevoCuponInput,
} from "@/lib/data/ruleta";
import type { ConfigRuleta } from "@/lib/ruleta";

function revalidarTienda() {
  revalidatePath("/admin/accesorios", "layout");
  revalidatePath("/accesorios", "layout");
  revalidatePath("/");
}

export async function crearAccesorioAction(input: AccesorioInput) {
  await verifyJefe();
  await crearAccesorio(input);
  revalidarTienda();
}

export async function actualizarAccesorioAction(id: string, input: AccesorioInput) {
  await verifyJefe();
  await actualizarAccesorio(id, input);
  revalidarTienda();
}

export async function eliminarAccesorioAction(id: string) {
  await verifyJefe();
  const resultado = await eliminarAccesorio(id);
  revalidarTienda();
  return resultado;
}

export async function actualizarEstadoPedidoAccesorioAction(id: string, estado: EstadoPedidoAccesorio) {
  await verifyJefe();
  await actualizarEstadoPedidoAccesorio(id, estado);
  revalidarTienda();
}

export async function generarCuponAction(input: NuevoCuponInput) {
  const session = await verifyJefe();
  const cupon = await generarCupon(input, session.nombre ?? null);
  revalidatePath("/admin/accesorios/cupones");
  return { codigo: cupon.codigo };
}

export async function anularCuponAction(id: string, anulado: boolean) {
  await verifyJefe();
  await anularCupon(id, anulado);
  revalidatePath("/admin/accesorios/cupones");
}

export async function guardarConfigRuletaAction(config: ConfigRuleta) {
  await verifyJefe();
  await guardarConfigRuleta(config);
  revalidarTienda();
}

export async function guardarDecoracionNavidenaAction(activa: boolean) {
  await verifyJefe();
  await guardarDecoracionNavidena(activa);
  // Los copos salen en todo el sitio público.
  revalidatePath("/", "layout");
}

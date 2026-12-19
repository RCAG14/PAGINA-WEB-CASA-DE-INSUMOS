import { cache } from "react";
import { prisma } from "@/lib/prisma";

export interface RedSocialInput {
  plataforma: string;
  url: string;
  activo: boolean;
}

export interface NumeroContactoInput {
  etiqueta: string;
  numero: string;
  activo: boolean;
}

export async function getRedesSociales() {
  return prisma.redSocial.findMany({ where: { activo: true }, orderBy: { orden: "asc" } });
}

export async function getRedesSocialesAdmin() {
  return prisma.redSocial.findMany({ orderBy: { orden: "asc" } });
}

export async function crearRedSocial(input: RedSocialInput) {
  const count = await prisma.redSocial.count();
  return prisma.redSocial.create({ data: { ...input, orden: count } });
}

export async function actualizarRedSocial(id: string, input: RedSocialInput) {
  return prisma.redSocial.update({ where: { id }, data: input });
}

export async function eliminarRedSocial(id: string) {
  await prisma.redSocial.delete({ where: { id } });
}

export async function getNumerosContacto() {
  return prisma.numeroContacto.findMany({ where: { activo: true }, orderBy: { orden: "asc" } });
}

export async function getNumerosContactoAdmin() {
  return prisma.numeroContacto.findMany({ orderBy: { orden: "asc" } });
}

/** Memoizado por render: la burbuja de WhatsApp y varios CTA lo piden cada uno por su cuenta. */
export const getNumeroWhatsappPrincipal = cache(async () => {
  const numero = await prisma.numeroContacto.findFirst({
    where: { activo: true },
    orderBy: { orden: "asc" },
  });
  return numero?.numero ?? null;
});

/** Solo se usa si en el admin no hay ningún número activo, para no dejar enlaces rotos. */
const WHATSAPP_RESPALDO = "59169740628";

/** Número de WhatsApp del admin, o el de respaldo si no hay ninguno activo. */
export async function getNumeroWhatsapp(): Promise<string> {
  return (await getNumeroWhatsappPrincipal()) ?? WHATSAPP_RESPALDO;
}

/** El mismo número para mostrar en textos (sin el 591 de Bolivia): 59169740628 → 69740628. */
export function numeroParaMostrar(numero: string): string {
  const digitos = numero.replace(/\D/g, "");
  return digitos.startsWith("591") && digitos.length === 11 ? digitos.slice(3) : digitos;
}

export async function crearNumeroContacto(input: NumeroContactoInput) {
  const count = await prisma.numeroContacto.count();
  return prisma.numeroContacto.create({ data: { ...input, orden: count } });
}

export async function actualizarNumeroContacto(id: string, input: NumeroContactoInput) {
  return prisma.numeroContacto.update({ where: { id }, data: input });
}

export async function eliminarNumeroContacto(id: string) {
  await prisma.numeroContacto.delete({ where: { id } });
}

import type { Metadata } from "next";
import { cookies } from "next/headers";
import { CheckoutAccesorios } from "@/components/site/checkout-accesorios";
import { getNumeroWhatsappPrincipal } from "@/lib/data/contacto";
import { getPremioVigente } from "@/lib/data/ruleta";
import { COOKIE_CUPON } from "@/lib/ruleta";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Finalizar compra de accesorios",
  robots: { index: false },
};

export default async function CheckoutAccesoriosPage() {
  const codigo = (await cookies()).get(COOKIE_CUPON)?.value;
  const [premio, whatsapp] = await Promise.all([getPremioVigente(codigo), getNumeroWhatsappPrincipal()]);
  return <CheckoutAccesorios premio={premio?.premio ?? null} whatsapp={whatsapp} />;
}

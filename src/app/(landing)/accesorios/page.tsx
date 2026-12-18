import type { Metadata } from "next";
import { VisitTracker } from "@/components/site/visit-tracker";
import { SiteNavbar } from "@/components/site/site-navbar";
import { SiteFooter } from "@/components/site/site-footer";
import { AccesoriosHero } from "@/components/site/accesorios-hero";
import { AccesoriosStand } from "@/components/site/accesorios-stand";
import { AccesoriosCatalogo } from "@/components/site/accesorios-catalogo";
import { getDictionary } from "@/lib/i18n/locale";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getDictionary();
  const m = dict.meta.accesorios;

  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: { canonical: "/accesorios" },
    openGraph: {
      title: m.title,
      description: m.description,
      url: "/accesorios",
      type: "website",
      images: ["/accesorios/30-jbl-tune-720bt-en-uso.jpg"],
    },
  };
}

/**
 * Ventas por menor de accesorios: banner + stand + catálogo completo.
 * Productos, precios y fotos se editan en src/data/accesorios.ts.
 */
export default function AccesoriosPage() {
  return (
    <>
      <VisitTracker />
      <SiteNavbar seccion="accesorios" />
      <main className="flex-1">
        <AccesoriosHero />
        <AccesoriosStand />
        <AccesoriosCatalogo />
      </main>
      <SiteFooter seccion="accesorios" />
    </>
  );
}

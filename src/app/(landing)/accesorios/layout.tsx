import { VisitTracker } from "@/components/site/visit-tracker";
import { SiteNavbar } from "@/components/site/site-navbar";
import { SiteFooter } from "@/components/site/site-footer";
import { RegaloRuleta } from "@/components/site/regalo-ruleta";
import { AccesoriosCartProvider } from "@/lib/accesorios-cart";

export const dynamic = "force-dynamic";

/** Tienda de accesorios: catálogo, ficha de cada producto y checkout comparten carrito y regalo. */
export default function AccesoriosLayout({ children }: { children: React.ReactNode }) {
  return (
    <AccesoriosCartProvider>
      <VisitTracker />
      <SiteNavbar seccion="accesorios" />
      <main className="flex-1">{children}</main>
      <SiteFooter seccion="accesorios" />
      <RegaloRuleta />
    </AccesoriosCartProvider>
  );
}

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AccesoriosSidebar } from "@/components/admin/accesorios-sidebar";
import { verifyJefe, verifyModuloActivo } from "@/lib/auth/dal";
import { getLogo } from "@/lib/data/landing";

export default async function AccesoriosModuleLayout({ children }: { children: React.ReactNode }) {
  await verifyJefe();
  await verifyModuloActivo("accesorios");
  const logo = await getLogo();

  return (
    <SidebarProvider>
      <AccesoriosSidebar logoUrl={logo?.url ?? null} />
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}

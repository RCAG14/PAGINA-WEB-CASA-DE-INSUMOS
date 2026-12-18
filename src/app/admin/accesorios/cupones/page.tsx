import { AdminTopbar } from "@/components/admin/admin-topbar";
import { CuponesManager } from "@/components/admin/cupones-manager";
import { getCupones } from "@/lib/data/ruleta";
import { SITE_URL } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export default async function AdminCuponesPage() {
  const cupones = await getCupones();

  return (
    <>
      <AdminTopbar title="Cupones del regalo" eyebrow="Tienda de Accesorios" />
      <div className="flex flex-col gap-6 p-4 sm:p-6">
        <p className="max-w-2xl text-sm text-muted-foreground">
          Genera un cupón por cliente y envíaselo. En la tienda toca el regalo, escribe el cupón y
          gira la ruleta. El premio se descuenta solo en su próxima compra. Aquí queda el historial
          de cada cupón: a quién se lo diste, qué salió en cada giro y si ya lo usó.
        </p>
        <CuponesManager cupones={cupones} urlTienda={`${SITE_URL}/accesorios`} />
      </div>
    </>
  );
}

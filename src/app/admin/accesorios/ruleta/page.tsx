import { AdminTopbar } from "@/components/admin/admin-topbar";
import { RuletaConfigForm } from "@/components/admin/ruleta-config-form";
import { getConfigRuleta, getDecoracionNavidena } from "@/lib/data/ruleta";

export const dynamic = "force-dynamic";

export default async function AdminRuletaPage() {
  const [config, decoracion] = await Promise.all([getConfigRuleta(), getDecoracionNavidena()]);

  return (
    <>
      <AdminTopbar title="Ruleta y decoración" eyebrow="Tienda de Accesorios" />
      <div className="flex max-w-4xl flex-col gap-6 p-4 sm:p-6">
        <RuletaConfigForm config={config} decoracion={decoracion} />
      </div>
    </>
  );
}

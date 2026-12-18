import { AdminTopbar } from "@/components/admin/admin-topbar";
import { AccesoriosTable } from "@/components/admin/accesorios-table";
import { getAccesoriosAdmin, siguienteNumeroAccesorio } from "@/lib/data/accesorios";

export const dynamic = "force-dynamic";

export default async function AdminAccesoriosProductosPage() {
  const [accesorios, siguienteNumero] = await Promise.all([
    getAccesoriosAdmin(),
    siguienteNumeroAccesorio(),
  ]);

  return (
    <>
      <AdminTopbar title="Productos" eyebrow="Tienda de Accesorios" />
      <div className="flex flex-col gap-6 p-4 sm:p-6">
        <p className="max-w-2xl text-sm text-muted-foreground">
          Catálogo de <code className="font-mono-technical text-xs">/accesorios</code>. Si le pones
          stock a un producto, cada pedido lo descuenta y en 0 aparece como agotado. Con el stock
          vacío el producto siempre se puede comprar.
        </p>
        <AccesoriosTable accesorios={accesorios} siguienteNumero={siguienteNumero} />
      </div>
    </>
  );
}

import { AdminTopbar } from "@/components/admin/admin-topbar";
import { PedidosAccesoriosTable } from "@/components/admin/pedidos-accesorios-table";
import { getPedidosAccesorios } from "@/lib/data/accesorios";
import { formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminAccesoriosPedidosPage() {
  const pedidos = await getPedidosAccesorios();
  const pendientes = pedidos.filter((p) => p.estado === "Pendiente de pago");
  const cobrado = pedidos
    .filter((p) => p.estado === "Pagado" || p.estado === "Entregado")
    .reduce((acc, p) => acc + p.total, 0);

  return (
    <>
      <AdminTopbar title="Pedidos" eyebrow="Tienda de Accesorios" />
      <div className="flex flex-col gap-6 p-4 sm:p-6">
        <p className="max-w-2xl text-sm text-muted-foreground">
          El cliente paga el 100 % con QR y te escribe por WhatsApp. Cuando confirmes el pago,
          pasa el pedido a <strong>Pagado</strong>. Si lo cancelas, el stock vuelve y el cupón del
          regalo queda libre para otra compra.
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { label: "Pedidos", valor: String(pedidos.length) },
            { label: "Pendientes de pago", valor: String(pendientes.length) },
            { label: "Cobrado (pagados + entregados)", valor: formatPrice(cobrado) },
          ].map((k) => (
            <div key={k.label} className="rounded-xl border border-border/60 bg-card p-4 shadow-elevation-sm">
              <p className="font-mono-technical text-xs uppercase tracking-wider text-muted-foreground">{k.label}</p>
              <p className="mt-1 font-heading text-2xl font-bold">{k.valor}</p>
            </div>
          ))}
        </div>
        <PedidosAccesoriosTable pedidos={pedidos} />
      </div>
    </>
  );
}

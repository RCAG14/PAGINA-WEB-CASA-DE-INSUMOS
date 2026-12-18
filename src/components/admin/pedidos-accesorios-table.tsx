"use client";

import { Fragment, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Gift, MessageCircle, Store, Truck } from "lucide-react";
import { actualizarEstadoPedidoAccesorioAction } from "@/app/admin/accesorios/actions";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ESTADOS_PEDIDO_ACCESORIO, type EstadoPedidoAccesorio } from "@/data/accesorios";
import type { PedidoAccesorioAdmin } from "@/lib/data/accesorios";
import { formatPrice } from "@/lib/format";
import { PREMIOS, esPremio } from "@/lib/ruleta";
import { getErrorMessage, toast } from "@/lib/toast";
import { cn } from "@/lib/utils";

const TH = "font-mono-technical text-xs uppercase tracking-wider";

const COLOR_ESTADO: Record<EstadoPedidoAccesorio, string> = {
  "Pendiente de pago": "bg-amber-100 text-amber-900",
  Pagado: "bg-sky-100 text-sky-900",
  Entregado: "bg-emerald-100 text-emerald-900",
  Cancelado: "bg-muted text-muted-foreground line-through",
};

const fecha = new Intl.DateTimeFormat("es-BO", { dateStyle: "short", timeStyle: "short" });

export function PedidosAccesoriosTable({ pedidos }: { pedidos: PedidoAccesorioAdmin[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [abierto, setAbierto] = useState<string | null>(null);

  function cambiarEstado(id: string, estado: EstadoPedidoAccesorio) {
    if (estado === "Cancelado" && !window.confirm("¿Cancelar este pedido? Se devuelve el stock y se libera el cupón.")) {
      return;
    }
    startTransition(async () => {
      try {
        await actualizarEstadoPedidoAccesorioAction(id, estado);
        router.refresh();
        toast.success(`Pedido marcado como "${estado}".`);
      } catch (err) {
        toast.error({ title: "No se pudo cambiar el estado", description: getErrorMessage(err, "Intenta de nuevo.") });
      }
    });
  }

  if (pedidos.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
        Todavía no hay pedidos de accesorios.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-border/60 bg-card shadow-elevation-sm">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className={TH}>Pedido</TableHead>
            <TableHead className={TH}>Cliente</TableHead>
            <TableHead className={TH}>Entrega</TableHead>
            <TableHead className={`${TH} text-right`}>Total</TableHead>
            <TableHead className={TH}>Estado</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pedidos.map((p) => {
            const telefono = p.cliente.telefono.replace(/[^\d]/g, "");
            const items = p.detalles.reduce((acc, d) => acc + d.cantidad, 0);
            return (
              <Fragment key={p.id}>
                <TableRow>
                  <TableCell>
                    <button
                      type="button"
                      onClick={() => setAbierto(abierto === p.id ? null : p.id)}
                      className="flex items-center gap-1.5 text-left"
                      aria-expanded={abierto === p.id}
                    >
                      <ChevronDown
                        className={cn("size-4 text-muted-foreground transition-transform", abierto === p.id && "rotate-180")}
                      />
                      <span>
                        <span className="block font-mono-technical text-xs font-semibold">{p.codigo}</span>
                        <span className="block text-xs text-muted-foreground">
                          {fecha.format(new Date(p.fecha))} · {items} ítem{items === 1 ? "" : "s"}
                        </span>
                      </span>
                    </button>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm font-medium">{p.cliente.nombre}</p>
                    <a
                      href={`https://wa.me/${telefono}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                    >
                      <MessageCircle className="size-3" /> {p.cliente.telefono}
                    </a>
                  </TableCell>
                  <TableCell className="text-xs">
                    <span className="inline-flex items-center gap-1.5">
                      {p.entrega === "envio" ? <Truck className="size-3.5" /> : <Store className="size-3.5" />}
                      {p.entrega === "envio" ? "Envío" : "Recojo en stand"}
                    </span>
                    {p.envioGratis && <p className="font-semibold text-red-700">Envío gratis (premio)</p>}
                  </TableCell>
                  <TableCell className="text-right">
                    <p className="font-mono-technical text-sm font-semibold text-primary">{formatPrice(p.total)}</p>
                    {p.descuento > 0 && (
                      <p className="text-xs text-red-700">-{formatPrice(p.descuento)} premio</p>
                    )}
                  </TableCell>
                  <TableCell>
                    <Select
                      value={p.estado}
                      disabled={pending}
                      onValueChange={(v) => v && v !== p.estado && cambiarEstado(p.id, v as EstadoPedidoAccesorio)}
                    >
                      <SelectTrigger className={cn("h-8 w-44 border-0 text-xs font-semibold", COLOR_ESTADO[p.estado])}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {ESTADOS_PEDIDO_ACCESORIO.map((e) => (
                          <SelectItem key={e} value={e}>
                            {e}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
                {abierto === p.id && (
                  <TableRow className="bg-muted/30 hover:bg-muted/30">
                    <TableCell colSpan={5}>
                      <div className="grid gap-4 py-2 text-sm md:grid-cols-[2fr_1fr]">
                        <ul className="flex flex-col gap-1">
                          {p.detalles.map((d, i) => (
                            <li key={i} className="flex justify-between gap-4">
                              <span>
                                {d.cantidad} × {d.nombre}
                              </span>
                              <span className="font-mono-technical text-xs">{formatPrice(d.precio * d.cantidad)}</span>
                            </li>
                          ))}
                          <li className="mt-1 flex justify-between border-t border-border pt-1 text-xs text-muted-foreground">
                            <span>Subtotal</span>
                            <span>{formatPrice(p.subtotal)}</span>
                          </li>
                        </ul>
                        <div className="flex flex-col gap-1 text-xs text-muted-foreground">
                          {p.cliente.email && <p>Correo: {p.cliente.email}</p>}
                          {p.entrega === "envio" && (
                            <p>
                              Dirección: {p.cliente.direccion ?? "—"}, {p.cliente.ciudad ?? "—"}
                            </p>
                          )}
                          {p.cupon && (
                            <p className="inline-flex items-center gap-1 text-red-700">
                              <Gift className="size-3" /> Cupón {p.cupon.codigo}
                              {esPremio(p.cupon.premio) && ` · ${PREMIOS[p.cupon.premio].etiqueta}`}
                            </p>
                          )}
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </Fragment>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}

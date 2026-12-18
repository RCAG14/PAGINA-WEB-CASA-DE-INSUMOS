"use client";

import { useMemo, useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Ban, Check, Copy, Gift, MessageCircle, RotateCcw, Search, Ticket } from "lucide-react";
import { anularCuponAction, generarCuponAction } from "@/app/admin/accesorios/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { CuponAdmin, EstadoCupon } from "@/lib/data/ruleta";
import { PREMIOS, esPremio } from "@/lib/ruleta";
import { getErrorMessage, toast } from "@/lib/toast";
import { cn } from "@/lib/utils";

const TH = "font-mono-technical text-xs uppercase tracking-wider";
const fecha = new Intl.DateTimeFormat("es-BO", { dateStyle: "short", timeStyle: "short" });

const COLOR: Record<EstadoCupon, string> = {
  "Sin usar": "bg-secondary text-primary",
  "En juego": "bg-sky-100 text-sky-900",
  "Con premio": "bg-amber-100 text-amber-900",
  Canjeado: "bg-emerald-100 text-emerald-900",
  "Sin premio": "bg-muted text-muted-foreground",
  Anulado: "bg-muted text-muted-foreground line-through",
};

const RESULTADO: Record<string, string> = {
  envio_gratis: "Envío gratis",
  descuento_15: "15%",
  descuento_5: "5%",
  reintentar: "Otra vez",
};

function mensajeCliente(nombre: string, codigo: string, url: string) {
  return `Hola ${nombre}, ¡tienes un regalo de Casa de Insumos! 🎁 Entra a ${url}, toca el regalo y escribe tu cupón *${codigo}* para girar la ruleta y ganar un premio sorpresa en tu compra.`;
}

export function CuponesManager({ cupones, urlTienda }: { cupones: CuponAdmin[]; urlTienda: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [form, setForm] = useState({ clienteNombre: "", clienteTelefono: "", nota: "" });
  const [ultimo, setUltimo] = useState<{ codigo: string; nombre: string; telefono: string } | null>(null);
  const [copiado, setCopiado] = useState(false);
  const [busqueda, setBusqueda] = useState("");

  function generar(e: FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      try {
        const r = await generarCuponAction({
          clienteNombre: form.clienteNombre,
          clienteTelefono: form.clienteTelefono || null,
          nota: form.nota || null,
        });
        setUltimo({ codigo: r.codigo, nombre: form.clienteNombre.trim(), telefono: form.clienteTelefono.replace(/\D/g, "") });
        setCopiado(false);
        setForm({ clienteNombre: "", clienteTelefono: "", nota: "" });
        router.refresh();
        toast.success(`Cupón ${r.codigo} generado.`);
      } catch (err) {
        toast.error({ title: "No se pudo generar el cupón", description: getErrorMessage(err, "Intenta de nuevo.") });
      }
    });
  }

  function anular(c: CuponAdmin, anulado: boolean) {
    if (anulado && !window.confirm(`¿Anular el cupón ${c.codigo}? El cliente ya no podrá usarlo.`)) return;
    startTransition(async () => {
      try {
        await anularCuponAction(c.id, anulado);
        router.refresh();
      } catch (err) {
        toast.error({ title: "No se pudo actualizar", description: getErrorMessage(err, "Intenta de nuevo.") });
      }
    });
  }

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    if (!q) return cupones;
    return cupones.filter(
      (c) =>
        c.codigo.toLowerCase().includes(q) ||
        c.clienteNombre.toLowerCase().includes(q) ||
        (c.clienteTelefono ?? "").includes(q)
    );
  }, [cupones, busqueda]);

  const resumen = useMemo(() => {
    const cuenta = (e: EstadoCupon) => cupones.filter((c) => c.estado === e).length;
    return [
      { label: "Generados", valor: cupones.length },
      { label: "Sin usar", valor: cuenta("Sin usar") },
      { label: "Con premio sin canjear", valor: cuenta("Con premio") },
      { label: "Canjeados", valor: cuenta("Canjeado") },
    ];
  }, [cupones]);

  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,420px)_1fr]">
        <form
          onSubmit={generar}
          className="flex flex-col gap-4 rounded-xl border border-border/60 bg-card p-5 shadow-elevation-sm"
        >
          <p className="flex items-center gap-2 font-mono-technical text-xs uppercase tracking-wider text-muted-foreground">
            <Ticket className="size-4" /> Generar cupón
          </p>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="cu-nombre" className="text-xs">
              Cliente
            </Label>
            <Input
              id="cu-nombre"
              required
              placeholder="Nombre del cliente"
              value={form.clienteNombre}
              onChange={(e) => setForm((f) => ({ ...f, clienteNombre: e.target.value }))}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="cu-tel" className="text-xs">
              Celular (opcional, con código de país)
            </Label>
            <Input
              id="cu-tel"
              type="tel"
              placeholder="591 70000000"
              value={form.clienteTelefono}
              onChange={(e) => setForm((f) => ({ ...f, clienteTelefono: e.target.value }))}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="cu-nota" className="text-xs">
              Nota (opcional)
            </Label>
            <Input
              id="cu-nota"
              placeholder="Ej. compró en el stand el 18/12"
              value={form.nota}
              onChange={(e) => setForm((f) => ({ ...f, nota: e.target.value }))}
            />
          </div>
          <Button type="submit" disabled={pending} className="gap-2">
            <Gift className="size-4" /> Generar cupón
          </Button>

          {ultimo && (
            <div className="flex flex-col gap-2 rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="text-xs text-amber-900">Cupón para {ultimo.nombre}:</p>
              <p className="font-mono-technical text-xl font-bold tracking-wider text-amber-950">{ultimo.codigo}</p>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="gap-1.5"
                  onClick={async () => {
                    await navigator.clipboard.writeText(ultimo.codigo);
                    setCopiado(true);
                  }}
                >
                  {copiado ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                  {copiado ? "Copiado" : "Copiar"}
                </Button>
                {ultimo.telefono && (
                  <a
                    href={`https://wa.me/${ultimo.telefono}?text=${encodeURIComponent(
                      mensajeCliente(ultimo.nombre, ultimo.codigo, urlTienda)
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground hover:bg-primary/90"
                  >
                    <MessageCircle className="size-3.5" /> Enviar por WhatsApp
                  </a>
                )}
              </div>
            </div>
          )}
        </form>

        <div className="grid content-start gap-3 sm:grid-cols-2">
          {resumen.map((k) => (
            <div key={k.label} className="rounded-xl border border-border/60 bg-card p-4 shadow-elevation-sm">
              <p className="font-mono-technical text-xs uppercase tracking-wider text-muted-foreground">{k.label}</p>
              <p className="mt-1 font-heading text-2xl font-bold">{k.valor}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono-technical text-xs uppercase tracking-wider text-muted-foreground">
            Historial de cupones
          </p>
          <div className="relative sm:w-72">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar código, cliente o celular"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>
        <div className="overflow-x-auto rounded-xl border border-border/60 bg-card shadow-elevation-sm">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className={TH}>Cupón</TableHead>
                <TableHead className={TH}>Cliente</TableHead>
                <TableHead className={TH}>Giros</TableHead>
                <TableHead className={TH}>Premio</TableHead>
                <TableHead className={TH}>Estado</TableHead>
                <TableHead className={`${TH} text-right`}>Acción</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtrados.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="py-8 text-center text-sm text-muted-foreground">
                    No hay cupones todavía.
                  </TableCell>
                </TableRow>
              )}
              {filtrados.map((c) => (
                <TableRow key={c.id}>
                  <TableCell>
                    <p className="font-mono-technical text-xs font-semibold">{c.codigo}</p>
                    <p className="text-xs text-muted-foreground">
                      {fecha.format(new Date(c.creadoEn))}
                      {c.creadoPor && ` · ${c.creadoPor}`}
                    </p>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm font-medium">{c.clienteNombre}</p>
                    {c.clienteTelefono && <p className="text-xs text-muted-foreground">{c.clienteTelefono}</p>}
                    {c.nota && <p className="text-xs italic text-muted-foreground">{c.nota}</p>}
                  </TableCell>
                  <TableCell className="text-xs">
                    {c.giros.length === 0 ? (
                      <span className="text-muted-foreground">—</span>
                    ) : (
                      <ol className="flex flex-wrap gap-1">
                        {c.giros.map((g) => (
                          <li
                            key={g.numero}
                            className={cn(
                              "rounded px-1.5 py-0.5",
                              g.resultado === "reintentar" ? "bg-muted" : "bg-amber-100 text-amber-900"
                            )}
                          >
                            {g.numero}. {RESULTADO[g.resultado] ?? g.resultado}
                          </li>
                        ))}
                      </ol>
                    )}
                  </TableCell>
                  <TableCell className="text-xs">
                    {esPremio(c.premio) ? (
                      <span className="font-semibold text-red-700">{PREMIOS[c.premio].etiqueta}</span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                    {c.pedidoCodigo && <p className="text-muted-foreground">Pedido {c.pedidoCodigo}</p>}
                  </TableCell>
                  <TableCell>
                    <span className={cn("rounded-full px-2 py-0.5 text-xs font-semibold", COLOR[c.estado])}>
                      {c.estado}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    {c.estado === "Anulado" ? (
                      <Button size="sm" variant="outline" className="gap-1" onClick={() => anular(c, false)}>
                        <RotateCcw className="size-3.5" /> Reactivar
                      </Button>
                    ) : c.estado !== "Canjeado" ? (
                      <Button size="sm" variant="outline" className="gap-1" onClick={() => anular(c, true)}>
                        <Ban className="size-3.5" /> Anular
                      </Button>
                    ) : null}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}

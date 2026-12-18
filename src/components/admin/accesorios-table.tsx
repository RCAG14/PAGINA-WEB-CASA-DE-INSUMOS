"use client";

import Image from "next/image";
import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ExternalLink, Package, Pencil, Plus, Search, Trash2 } from "lucide-react";
import {
  actualizarAccesorioAction,
  crearAccesorioAction,
  eliminarAccesorioAction,
} from "@/app/admin/accesorios/actions";
import { AccesorioFormDialog } from "@/components/admin/accesorio-form-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CATEGORIAS, nombreCategoria } from "@/data/accesorios";
import type { AccesorioAdmin, AccesorioInput } from "@/lib/data/accesorios";
import { formatPrice } from "@/lib/format";
import { getErrorMessage, toast } from "@/lib/toast";

const TH = "font-mono-technical text-xs uppercase tracking-wider";

function aInput(a: AccesorioAdmin): AccesorioInput {
  return {
    numero: a.numero,
    nombre: a.nombre,
    categoria: a.categoria,
    precio: a.precio,
    marca: a.marca,
    estado: a.estado,
    descripcion: a.descripcion,
    fotos: a.fotos,
    stock: a.stock,
    activo: a.activo,
  };
}

export function AccesoriosTable({
  accesorios,
  siguienteNumero,
}: {
  accesorios: AccesorioAdmin[];
  siguienteNumero: number;
}) {
  const router = useRouter();
  const [, startTransition] = useTransition();
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("todas");

  function run(accion: () => Promise<unknown>, errorTitulo: string, exito?: string) {
    startTransition(async () => {
      try {
        await accion();
        router.refresh();
        if (exito) toast.success(exito);
      } catch (err) {
        toast.error({ title: errorTitulo, description: getErrorMessage(err, "Intenta de nuevo.") });
      }
    });
  }

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return accesorios.filter(
      (a) =>
        (categoria === "todas" || a.categoria === categoria) &&
        (!q ||
          a.nombre.toLowerCase().includes(q) ||
          (a.marca ?? "").toLowerCase().includes(q) ||
          String(a.numero) === q)
    );
  }, [accesorios, busqueda, categoria]);

  const nuevo: AccesorioInput = {
    numero: siguienteNumero,
    nombre: "",
    categoria: categoria === "todas" ? "" : categoria,
    precio: 0,
    marca: null,
    estado: null,
    descripcion: null,
    fotos: [],
    stock: null,
    activo: true,
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por nombre, marca o número"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={categoria} onValueChange={(v) => setCategoria(v ?? "todas")}>
          <SelectTrigger className="sm:w-60">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todas">Todas las categorías</SelectItem>
            {CATEGORIAS.map((c) => (
              <SelectItem key={c.slug} value={c.slug}>
                {c.nombre}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <AccesorioFormDialog
          titulo="Nuevo producto"
          inicial={nuevo}
          trigger={<Button />}
          triggerContent={
            <>
              <Plus className="size-4" /> Añadir producto
            </>
          }
          onSubmit={(v) => run(() => crearAccesorioAction(v), "No se pudo crear", "Producto creado.")}
        />
      </div>

      <p className="text-xs text-muted-foreground">
        {filtrados.length} de {accesorios.length} productos
      </p>

      <div className="overflow-x-auto rounded-xl border border-border/60 bg-card shadow-elevation-sm">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className={TH}>N.º</TableHead>
              <TableHead className={TH}>Producto</TableHead>
              <TableHead className={TH}>Categoría</TableHead>
              <TableHead className={`${TH} text-right`}>Precio</TableHead>
              <TableHead className={`${TH} text-right`}>Stock</TableHead>
              <TableHead className={TH}>Estado</TableHead>
              <TableHead className={`${TH} text-right`}>Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtrados.map((a) => (
              <TableRow key={a.id} className={a.activo ? undefined : "opacity-60"}>
                <TableCell className="font-mono-technical text-xs">{a.numero}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <span className="relative size-11 shrink-0 overflow-hidden rounded-md border border-border/60 bg-white">
                      {a.fotos[0] ? (
                        <Image src={a.fotos[0]} alt="" fill sizes="44px" className="object-cover" />
                      ) : (
                        <Package className="m-auto mt-2.5 size-5 text-muted-foreground" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="line-clamp-2 max-w-sm text-sm font-medium">{a.nombre}</p>
                      <p className="text-xs text-muted-foreground">
                        {[a.marca, a.estado].filter(Boolean).join(" · ") || "Nuevo"}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">{nombreCategoria(a.categoria)}</TableCell>
                <TableCell className="text-right font-mono-technical text-xs font-semibold text-primary">
                  {formatPrice(a.precio)}
                </TableCell>
                <TableCell className="text-right font-mono-technical text-xs">
                  {a.stock === null ? (
                    <span className="text-muted-foreground">—</span>
                  ) : a.stock === 0 ? (
                    <span className="font-semibold text-destructive">Agotado</span>
                  ) : (
                    a.stock
                  )}
                </TableCell>
                <TableCell>
                  <span
                    className={
                      a.activo
                        ? "rounded-full bg-primary px-2 py-0.5 font-mono-technical text-xs uppercase text-primary-foreground"
                        : "rounded-full border border-border px-2 py-0.5 font-mono-technical text-xs uppercase text-muted-foreground"
                    }
                  >
                    {a.activo ? "Visible" : "Oculto"}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-end gap-1.5">
                    <a
                      href={`/accesorios/${a.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Ver ficha pública"
                      className="flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                      <ExternalLink className="size-4" />
                    </a>
                    <AccesorioFormDialog
                      titulo="Editar producto"
                      inicial={aInput(a)}
                      trigger={<Button variant="outline" size="icon" aria-label="Editar" />}
                      triggerContent={<Pencil className="size-4" />}
                      onSubmit={(v) =>
                        run(() => actualizarAccesorioAction(a.id, v), "No se pudo guardar", "Cambios guardados.")
                      }
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Eliminar"
                      onClick={() => {
                        const aviso =
                          a.pedidos > 0
                            ? `"${a.nombre}" tiene pedidos: se ocultará de la tienda en vez de borrarse. ¿Continuar?`
                            : `¿Eliminar "${a.nombre}"? No se puede deshacer.`;
                        if (!window.confirm(aviso)) return;
                        run(async () => {
                          const r = await eliminarAccesorioAction(a.id);
                          toast.success(r === "ocultado" ? "Producto ocultado." : "Producto eliminado.");
                        }, "No se pudo eliminar");
                      }}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

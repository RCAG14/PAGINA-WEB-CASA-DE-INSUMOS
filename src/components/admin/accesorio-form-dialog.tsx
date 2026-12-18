"use client";

import { useState, type FormEvent, type ReactElement, type ReactNode } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MultiStorageUploader } from "@/components/admin/multi-storage-uploader";
import type { StorageAsset } from "@/components/admin/storage-uploader";
import { CATEGORIAS } from "@/data/accesorios";
import type { AccesorioInput } from "@/lib/data/accesorios";

const ESTADOS = ["Nuevo", "Usado, como nuevo", "Usado, buen estado", "Usado, aceptable"] as const;

/** Las fotos guardadas son solo URLs; el path de Storage se recupera de la URL si es de Supabase. */
function aAssets(fotos: string[]): StorageAsset[] {
  return fotos.map((url) => {
    const marca = "/storage/v1/object/public/";
    const i = url.indexOf(marca);
    // URL pública: .../object/public/<bucket>/<path>. El DELETE de /api/upload espera <path>.
    const path = i >= 0 ? url.slice(i + marca.length).split("/").slice(1).join("/") : "";
    return { url, path };
  });
}

export function AccesorioFormDialog({
  trigger,
  triggerContent,
  inicial,
  titulo,
  onSubmit,
}: {
  trigger: ReactElement;
  triggerContent: ReactNode;
  inicial: AccesorioInput;
  titulo: string;
  onSubmit: (valores: AccesorioInput) => void;
}) {
  const [abierto, setAbierto] = useState(false);
  const [v, setV] = useState<AccesorioInput>(inicial);
  const [fotos, setFotos] = useState<StorageAsset[]>(aAssets(inicial.fotos));
  const [stockTexto, setStockTexto] = useState(inicial.stock === null ? "" : String(inicial.stock));

  function cambiarAbierto(siguiente: boolean) {
    setAbierto(siguiente);
    if (siguiente) {
      setV(inicial);
      setFotos(aAssets(inicial.fotos));
      setStockTexto(inicial.stock === null ? "" : String(inicial.stock));
    }
  }

  function enviar(e: FormEvent) {
    e.preventDefault();
    onSubmit({
      ...v,
      estado: v.estado === "Nuevo" ? null : v.estado,
      stock: stockTexto.trim() === "" ? null : Number(stockTexto),
      fotos: fotos.map((f) => f.url),
    });
    setAbierto(false);
  }

  const estadoActual = v.estado ?? "Nuevo";
  const estadoEsLista = (ESTADOS as readonly string[]).includes(estadoActual);

  return (
    <Dialog open={abierto} onOpenChange={cambiarAbierto}>
      <DialogTrigger render={trigger}>{triggerContent}</DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <form onSubmit={enviar} className="flex flex-col gap-4">
          <DialogHeader>
            <DialogTitle className="font-mono-technical text-sm uppercase tracking-wider">{titulo}</DialogTitle>
            <DialogDescription>
              Se muestra en /accesorios. El precio va en bolivianos. Deja el stock vacío si no
              quieres controlarlo.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 sm:grid-cols-[100px_1fr]">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="ac-numero" className="text-xs">
                N.º catálogo
              </Label>
              <Input
                id="ac-numero"
                type="number"
                min={1}
                required
                value={v.numero}
                onChange={(e) => setV((c) => ({ ...c, numero: Number(e.target.value) }))}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="ac-nombre" className="text-xs">
                Nombre
              </Label>
              <Input
                id="ac-nombre"
                required
                value={v.nombre}
                onChange={(e) => setV((c) => ({ ...c, nombre: e.target.value }))}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs">Categoría</Label>
              <Select value={v.categoria} onValueChange={(x) => x && setV((c) => ({ ...c, categoria: x }))}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Elige una categoría" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIAS.map((cat) => (
                    <SelectItem key={cat.slug} value={cat.slug}>
                      {cat.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="ac-precio" className="text-xs">
                Precio (Bs)
              </Label>
              <Input
                id="ac-precio"
                type="number"
                min={0.01}
                step="0.01"
                required
                value={v.precio}
                onChange={(e) => setV((c) => ({ ...c, precio: Number(e.target.value) }))}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="ac-marca" className="text-xs">
                Marca (opcional)
              </Label>
              <Input
                id="ac-marca"
                value={v.marca ?? ""}
                onChange={(e) => setV((c) => ({ ...c, marca: e.target.value }))}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="ac-stock" className="text-xs">
                Stock (vacío = sin control)
              </Label>
              <Input
                id="ac-stock"
                type="number"
                min={0}
                step={1}
                placeholder="Sin control"
                value={stockTexto}
                onChange={(e) => setStockTexto(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-xs">Estado</Label>
            <Select
              value={estadoEsLista ? estadoActual : "otro"}
              onValueChange={(x) =>
                x && setV((c) => ({ ...c, estado: x === "otro" ? "" : x === "Nuevo" ? null : x }))
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ESTADOS.map((e) => (
                  <SelectItem key={e} value={e}>
                    {e}
                  </SelectItem>
                ))}
                <SelectItem value="otro">Otro (escribir)</SelectItem>
              </SelectContent>
            </Select>
            {!estadoEsLista && (
              <Input
                aria-label="Estado personalizado"
                placeholder="Ej. Usado, con detalles en la caja"
                value={v.estado ?? ""}
                onChange={(e) => setV((c) => ({ ...c, estado: e.target.value }))}
              />
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="ac-desc" className="text-xs">
              Descripción corta (opcional)
            </Label>
            <Textarea
              id="ac-desc"
              rows={3}
              value={v.descripcion ?? ""}
              onChange={(e) => setV((c) => ({ ...c, descripcion: e.target.value }))}
            />
          </div>

          <MultiStorageUploader
            value={fotos}
            onChange={setFotos}
            folder="casa-de-insumos/accesorios"
            max={8}
            label="Fotos (la primera es la principal)"
          />

          <div className="flex items-center justify-between rounded-lg border border-border/60 px-3 py-2">
            <Label htmlFor="ac-activo" className="text-xs">
              Visible en la tienda
            </Label>
            <Switch id="ac-activo" checked={v.activo} onCheckedChange={(x) => setV((c) => ({ ...c, activo: x }))} />
          </div>

          <DialogFooter>
            <DialogClose render={<Button type="button" variant="outline" />}>Cancelar</DialogClose>
            <Button type="submit" disabled={!v.categoria}>
              Guardar
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

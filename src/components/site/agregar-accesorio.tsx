"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { topeCantidadAccesorio, useCarritoAccesorios } from "@/lib/accesorios-cart";
import { useI18n } from "@/lib/i18n/locale-context";
import { RUTA_ACCESORIOS } from "@/lib/secciones";
import { cn } from "@/lib/utils";

export interface ProductoParaCarrito {
  id: string;
  slug: string;
  nombre: string;
  precio: number;
  foto: string | null;
  stock: number | null;
}

/** Botón compacto de las tarjetas del catálogo. */
export function AgregarAccesorioBoton({
  producto,
  className,
}: {
  producto: ProductoParaCarrito;
  className?: string;
}) {
  const { agregar } = useCarritoAccesorios();
  const { dict } = useI18n();
  const [agregado, setAgregado] = useState(false);

  return (
    <Button
      type="button"
      size="sm"
      className={cn("w-full gap-1.5", className)}
      onClick={() => {
        agregar(producto);
        setAgregado(true);
        window.setTimeout(() => setAgregado(false), 1600);
      }}
    >
      {agregado ? <Check className="size-4" /> : <ShoppingBag className="size-4" />}
      {agregado ? dict.tienda.added : dict.tienda.addToCart}
    </Button>
  );
}

/** Selector de cantidad + "Agregar" + "Comprar ahora" de la ficha del producto. */
export function AgregarAccesorioPanel({ producto }: { producto: ProductoParaCarrito }) {
  const { agregar } = useCarritoAccesorios();
  const { dict } = useI18n();
  const t = dict.tienda;
  const router = useRouter();
  const max = topeCantidadAccesorio(producto.stock);
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground">{t.quantity}</span>
        <div className="flex items-center overflow-hidden rounded-lg border border-border">
          <button
            type="button"
            onClick={() => setCantidad((c) => Math.max(1, c - 1))}
            disabled={cantidad <= 1}
            aria-label={t.decrease}
            className="flex size-10 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-30"
          >
            <Minus className="size-4" />
          </button>
          <span className="w-10 text-center font-semibold" aria-live="polite">
            {cantidad}
          </span>
          <button
            type="button"
            onClick={() => setCantidad((c) => Math.min(max, c + 1))}
            disabled={cantidad >= max}
            aria-label={t.increase}
            className="flex size-10 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-30"
          >
            <Plus className="size-4" />
          </button>
        </div>
        {producto.stock !== null && (
          <span className="text-xs text-muted-foreground">
            {t.stockLeft.replace("{n}", String(producto.stock))}
          </span>
        )}
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <Button
          type="button"
          size="lg"
          variant="outline"
          className="gap-2"
          onClick={() => {
            agregar(producto, cantidad);
            setAgregado(true);
            window.setTimeout(() => setAgregado(false), 1800);
          }}
        >
          {agregado ? <Check className="size-4" /> : <ShoppingBag className="size-4" />}
          {agregado ? t.added : t.addToCart}
        </Button>
        <Button
          type="button"
          size="lg"
          className="gap-2"
          onClick={() => {
            agregar(producto, cantidad);
            router.push(`${RUTA_ACCESORIOS}/checkout`);
          }}
        >
          {t.buyNow}
        </Button>
      </div>
    </div>
  );
}

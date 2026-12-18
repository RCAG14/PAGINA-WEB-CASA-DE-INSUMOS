"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Package, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/format";
import { topeCantidadAccesorio, useCarritoAccesorios } from "@/lib/accesorios-cart";
import { useI18n } from "@/lib/i18n/locale-context";
import { RUTA_ACCESORIOS } from "@/lib/secciones";

export function AccesoriosCartSheet() {
  const { lineas, subtotal, totalItems, quitar, cambiarCantidad } = useCarritoAccesorios();
  const { dict } = useI18n();
  const t = dict.tienda;

  return (
    <Sheet>
      <SheetTrigger
        render={<Button variant="outline" size="icon" aria-label={t.cartOpen} className="relative" />}
      >
        <ShoppingBag className="size-4" />
        {totalItems > 0 && (
          <span className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-accent-foreground">
            {totalItems}
          </span>
        )}
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader className="border-b border-border/60">
          <SheetTitle className="font-heading text-lg font-semibold">
            {t.cartTitle} ({totalItems})
          </SheetTitle>
        </SheetHeader>

        {lineas.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-4 text-center">
            <ShoppingBag className="size-8 text-muted-foreground" strokeWidth={1.2} />
            <p className="text-sm text-muted-foreground">{t.cartEmpty}</p>
            <SheetClose
              render={
                <Link
                  href={`${RUTA_ACCESORIOS}#catalogo`}
                  className={buttonVariants({ variant: "secondary", size: "sm" })}
                />
              }
              nativeButton={false}
            >
              {t.keepShopping}
            </SheetClose>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4">
              <ul className="flex flex-col divide-y divide-border">
                {lineas.map((l) => (
                  <li key={l.id} className="flex gap-3 py-3">
                    <span className="relative size-16 shrink-0 overflow-hidden rounded-lg border border-border/60 bg-white">
                      {l.foto ? (
                        <Image src={l.foto} alt={l.nombre} fill sizes="64px" className="object-cover" />
                      ) : (
                        <Package className="m-auto size-6 text-muted-foreground" />
                      )}
                    </span>
                    <div className="flex flex-1 flex-col gap-1">
                      <div className="flex items-start justify-between gap-2">
                        <SheetClose
                          render={
                            <Link
                              href={`${RUTA_ACCESORIOS}/${l.slug}`}
                              className="text-left text-sm font-medium leading-snug transition-colors hover:text-primary"
                            />
                          }
                          nativeButton={false}
                        >
                          {l.nombre}
                        </SheetClose>
                        <button
                          type="button"
                          onClick={() => quitar(l.id)}
                          aria-label={t.remove}
                          className="text-muted-foreground transition-colors hover:text-destructive"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center overflow-hidden rounded-lg border border-border/60">
                          <button
                            type="button"
                            onClick={() => cambiarCantidad(l.id, l.cantidad - 1)}
                            disabled={l.cantidad <= 1}
                            className="flex size-8 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-30"
                            aria-label={t.decrease}
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="w-7 text-center text-sm font-semibold">{l.cantidad}</span>
                          <button
                            type="button"
                            onClick={() => cambiarCantidad(l.id, l.cantidad + 1)}
                            disabled={l.cantidad >= topeCantidadAccesorio(l.stock)}
                            className="flex size-8 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-30"
                            aria-label={t.increase}
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                        <span className="font-heading text-base font-semibold text-primary">
                          {formatPrice(l.precio * l.cantidad)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <SheetFooter className="border-t border-border/60">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">{t.subtotal}</span>
                <span className="font-heading text-xl font-bold text-primary">{formatPrice(subtotal)}</span>
              </div>
              <Separator />
              <SheetClose
                render={
                  <Link
                    href={`${RUTA_ACCESORIOS}/checkout`}
                    className={buttonVariants({ size: "lg", className: "w-full" })}
                  />
                }
                nativeButton={false}
              >
                {t.checkout}
              </SheetClose>
              <SheetClose render={<Button variant="outline" className="w-full" />}>
                {t.keepShopping}
              </SheetClose>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useTransition, type FormEvent } from "react";
import { CheckCircle2, Gift, MessageCircle, Package, QrCode, Store, Truck, TriangleAlert } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { confirmarPedidoAccesoriosAction } from "@/app/(landing)/accesorios/actions";
import { useCarritoAccesorios } from "@/lib/accesorios-cart";
import { formatPrice } from "@/lib/format";
import { useI18n } from "@/lib/i18n/locale-context";
import { HOME_CONTAINER } from "@/lib/layout";
import {
  DEFAULT_PHONE_COUNTRY,
  PHONE_COUNTRIES,
  buildFullPhone,
  isValidLocalPhone,
} from "@/lib/phone-countries";
import { PREMIOS, type PremioClave } from "@/lib/ruleta";
import { RUTA_ACCESORIOS } from "@/lib/secciones";
import { buildWhatsAppLink, cn } from "@/lib/utils";

const SECCION = "overflow-hidden rounded-xl border border-border/60 bg-card shadow-elevation-sm";
const SECCION_TITULO =
  "border-b border-border/60 bg-secondary px-4 py-3 font-heading text-base font-semibold text-primary";

type Entrega = "recojo" | "envio";

export function CheckoutAccesorios({
  premio,
  whatsapp,
}: {
  premio: PremioClave | null;
  /** Número de /admin/configuracion/contacto; null si no hay ninguno activo. */
  whatsapp: string | null;
}) {
  const { lineas, subtotal, totalItems, vaciar, listo } = useCarritoAccesorios();
  const { dict, locale } = useI18n();
  const t = dict.tienda;
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [exito, setExito] = useState<{ codigo: string; link: string | null } | null>(null);
  const [pais, setPais] = useState(DEFAULT_PHONE_COUNTRY);
  const [telefono, setTelefono] = useState("");
  const [telefonoTocado, setTelefonoTocado] = useState(false);
  const [entrega, setEntrega] = useState<Entrega>("recojo");
  const [form, setForm] = useState({ nombre: "", email: "", ciudad: "", direccion: "" });

  const telefonoValido = isValidLocalPhone(pais, telefono);

  // Vista previa del premio (el servidor lo vuelve a calcular al confirmar).
  const info = premio ? PREMIOS[premio] : null;
  const descuento =
    info && info.tipo === "descuento" ? Math.round(subtotal * info.porcentaje) / 100 : 0;
  const envioGratis = info?.tipo === "envio" && entrega === "envio";
  const total = subtotal - descuento;

  function enviar(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!telefonoValido) {
      setTelefonoTocado(true);
      setError(t.phoneInvalid);
      return;
    }

    // Se abre la pestaña dentro del clic para que el navegador no la bloquee.
    const ventana = whatsapp ? window.open("about:blank", "_blank") : null;
    if (ventana) ventana.opener = null;

    startTransition(async () => {
      const r = await confirmarPedidoAccesoriosAction({
        ...form,
        telefono: buildFullPhone(pais, telefono),
        entrega,
        lineas: lineas.map((l) => ({ accesorioId: l.id, cantidad: l.cantidad })),
      });
      if (!r.ok) {
        ventana?.close();
        setError(r.error);
        return;
      }
      const p = r.pedido;
      const mensaje = [
        t.whatsappOrder.replace("{codigo}", p.codigo),
        ...p.lineas.map((l) => `• ${l.cantidad} x ${l.nombre}`),
        t.whatsappDelivery.replace("{entrega}", entrega === "envio" ? t.shipping : t.pickup),
        p.descuento > 0 ? `${t.discount}: -${formatPrice(p.descuento)}.` : "",
        p.envioGratis ? `${t.freeShipping}.` : "",
        t.whatsappTotal.replace("{total}", formatPrice(p.total)),
      ]
        .filter(Boolean)
        .join("\n");
      const link = whatsapp ? buildWhatsAppLink(whatsapp, mensaje) : null;
      if (ventana && link) ventana.location.href = link;
      setExito({ codigo: p.codigo, link });
      vaciar();
    });
  }

  if (exito) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-5 px-4 py-16 text-center sm:py-24">
        <span className="flex size-16 items-center justify-center rounded-full bg-secondary text-primary">
          <CheckCircle2 className="size-8" />
        </span>
        <h1 className="font-heading text-2xl font-semibold">
          {t.successTitle.replace("{codigo}", exito.codigo)}
        </h1>
        <p className="text-base text-muted-foreground">{t.successDesc}</p>
        {exito.link && (
          <a
            href={exito.link}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ size: "lg", className: "gap-2" })}
          >
            <MessageCircle className="size-4" /> {t.openWhatsapp}
          </a>
        )}
        <Link href={`${RUTA_ACCESORIOS}#catalogo`} className="text-sm font-medium text-primary hover:underline">
          {t.backToCatalog}
        </Link>
      </div>
    );
  }

  if (listo && lineas.length === 0) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
        <h1 className="font-heading text-2xl font-semibold">{t.cartEmpty}</h1>
        <Link href={`${RUTA_ACCESORIOS}#catalogo`} className={buttonVariants({ size: "lg" })}>
          {t.keepShopping}
        </Link>
      </div>
    );
  }

  return (
    <div className={cn(HOME_CONTAINER, "py-8 lg:py-12")}>
      <h1 className="mb-4 font-heading text-2xl font-semibold sm:text-3xl">{t.checkoutTitle}</h1>
      <div className="mb-6 flex items-start gap-3 rounded-xl border border-primary/15 bg-secondary px-4 py-3 text-sm">
        <QrCode className="mt-0.5 size-5 shrink-0 text-primary" />
        <p className="text-foreground/85">{t.checkoutIntro}</p>
      </div>

      {premio && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
          <Gift className="mt-0.5 size-5 shrink-0" />
          <p>
            {info?.tipo === "envio" && entrega !== "envio"
              ? t.prizeNeedsShipping
              : t.prizeApplied.replace("{premio}", dict.regalo.prizes[premio])}
          </p>
        </div>
      )}

      {error && (
        <Alert className="mb-6 border-destructive/50 bg-destructive/10">
          <TriangleAlert className="size-4 text-destructive" />
          <AlertTitle className="text-sm font-semibold text-destructive">{t.errorTitle}</AlertTitle>
          <AlertDescription className="text-sm text-destructive">{error}</AlertDescription>
        </Alert>
      )}

      <form onSubmit={enviar} className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
        <div className="flex flex-col gap-6">
          <section className={SECCION}>
            <h2 className={SECCION_TITULO}>{t.yourData}</h2>
            <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5">
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <Label htmlFor="acc-nombre">{t.name}</Label>
                <Input
                  id="acc-nombre"
                  required
                  maxLength={120}
                  autoComplete="name"
                  value={form.nombre}
                  onChange={(e) => setForm((f) => ({ ...f, nombre: e.target.value }))}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="acc-telefono">{t.phone}</Label>
                <div className="flex gap-2">
                  <Select value={pais} onValueChange={(v) => setPais(v ?? DEFAULT_PHONE_COUNTRY)}>
                    <SelectTrigger className="shrink-0" aria-label={t.phoneCountry}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {PHONE_COUNTRIES.map((c) => (
                        <SelectItem key={c.iso2} value={c.iso2}>
                          +{c.dial} {locale === "en" ? c.nameEn : c.nameEs}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input
                    id="acc-telefono"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    required
                    placeholder="700 00000"
                    value={telefono}
                    aria-invalid={telefonoTocado && !telefonoValido}
                    onChange={(e) => setTelefono(e.target.value.replace(/\D/g, ""))}
                    onBlur={() => setTelefonoTocado(true)}
                  />
                </div>
                {telefonoTocado && !telefonoValido && (
                  <p className="text-xs text-destructive">{t.phoneInvalid}</p>
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="acc-email">{t.email}</Label>
                <Input
                  id="acc-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                />
              </div>
            </div>
          </section>

          <section className={SECCION}>
            <h2 className={SECCION_TITULO}>{t.delivery}</h2>
            <div className="flex flex-col gap-4 p-4 sm:p-5">
              <div role="radiogroup" aria-label={t.delivery} className="grid gap-3 sm:grid-cols-2">
                {(
                  [
                    { valor: "recojo", icono: Store, titulo: t.pickup, desc: t.pickupDesc },
                    { valor: "envio", icono: Truck, titulo: t.shipping, desc: t.shippingDesc },
                  ] as const
                ).map((o) => (
                  <button
                    key={o.valor}
                    type="button"
                    role="radio"
                    aria-checked={entrega === o.valor}
                    onClick={() => setEntrega(o.valor)}
                    className={cn(
                      "flex items-start gap-3 rounded-lg border p-3 text-left transition-colors",
                      entrega === o.valor
                        ? "border-primary bg-secondary ring-2 ring-primary/30"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <o.icono className="mt-0.5 size-5 shrink-0 text-primary" />
                    <span className="flex flex-col">
                      <span className="text-sm font-semibold">{o.titulo}</span>
                      <span className="text-xs text-muted-foreground">{o.desc}</span>
                    </span>
                  </button>
                ))}
              </div>
              {entrega === "envio" && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="acc-ciudad">{t.city}</Label>
                    <Input
                      id="acc-ciudad"
                      required
                      autoComplete="address-level2"
                      value={form.ciudad}
                      onChange={(e) => setForm((f) => ({ ...f, ciudad: e.target.value }))}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <Label htmlFor="acc-direccion">{t.address}</Label>
                    <Input
                      id="acc-direccion"
                      required
                      autoComplete="street-address"
                      placeholder={t.addressPlaceholder}
                      value={form.direccion}
                      onChange={(e) => setForm((f) => ({ ...f, direccion: e.target.value }))}
                    />
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-4 rounded-xl border border-border/60 bg-card p-5 shadow-elevation-sm lg:sticky lg:top-24">
          <h2 className="font-heading text-lg font-semibold">{t.summary}</h2>
          <ul className="flex max-h-72 flex-col divide-y divide-border/60 overflow-y-auto">
            {lineas.map((l) => (
              <li key={l.id} className="flex items-center gap-3 py-2.5">
                <span className="relative size-12 shrink-0 overflow-hidden rounded-lg border border-border/60 bg-white">
                  {l.foto ? (
                    <Image src={l.foto} alt={l.nombre} fill sizes="48px" className="object-cover" />
                  ) : (
                    <Package className="m-auto size-5 text-muted-foreground" />
                  )}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm font-medium">{l.nombre}</span>
                  <span className="text-xs text-muted-foreground">x{l.cantidad}</span>
                </span>
                <span className="text-sm font-semibold">{formatPrice(l.precio * l.cantidad)}</span>
              </li>
            ))}
          </ul>
          <Separator />
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">
              {t.subtotal} ({totalItems})
            </span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          {descuento > 0 && (
            <div className="flex justify-between text-sm text-red-700">
              <span>
                {t.discount} ({info?.porcentaje}%)
              </span>
              <span>-{formatPrice(descuento)}</span>
            </div>
          )}
          {envioGratis && (
            <div className="flex justify-between text-sm text-red-700">
              <span>{t.freeShipping}</span>
              <span>✓</span>
            </div>
          )}
          <div className="flex items-center justify-between">
            <span className="font-semibold">{t.total}</span>
            <span className="font-heading text-2xl font-bold text-primary">{formatPrice(total)}</span>
          </div>
          <Button type="submit" size="lg" className="w-full gap-2" disabled={pending || !listo}>
            <QrCode className="size-4" />
            {pending ? t.confirming : t.confirm}
          </Button>
        </div>
      </form>
    </div>
  );
}

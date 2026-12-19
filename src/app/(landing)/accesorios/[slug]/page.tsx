import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle, Package, QrCode, ShieldCheck } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { LightboxProvider, LightboxTrigger } from "@/components/site/image-lightbox";
import { AgregarAccesorioPanel } from "@/components/site/agregar-accesorio";
import { nombreCategoria } from "@/data/accesorios";
import { getAccesorioPorSlug, getAccesoriosRelacionados } from "@/lib/data/accesorios";
import { getNumeroWhatsappPrincipal } from "@/lib/data/contacto";
import { formatPrice } from "@/lib/format";
import { getDictionary } from "@/lib/i18n/locale";
import { HOME_CONTAINER } from "@/lib/layout";
import { RUTA_ACCESORIOS } from "@/lib/secciones";
import { buildWhatsAppLink, cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: PageProps<"/accesorios/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = await getAccesorioPorSlug(slug);
  if (!p) return { title: "Producto no encontrado" };
  const descripcion = [p.descripcion, `${formatPrice(p.precio)} en La Paz.`].filter(Boolean).join(" ");
  return {
    title: p.nombre,
    description: descripcion,
    alternates: { canonical: `${RUTA_ACCESORIOS}/${p.slug}` },
    openGraph: {
      title: p.nombre,
      description: descripcion,
      url: `${RUTA_ACCESORIOS}/${p.slug}`,
      images: p.fotos.slice(0, 1),
    },
  };
}

/** Ficha individual de un accesorio: fotos, precio, datos y compra. */
export default async function FichaAccesorioPage(props: PageProps<"/accesorios/[slug]">) {
  const { slug } = await props.params;
  const [p, { dict }, whatsappNumero] = await Promise.all([
    getAccesorioPorSlug(slug),
    getDictionary(),
    getNumeroWhatsappPrincipal(),
  ]);
  if (!p) notFound();

  const relacionados = await getAccesoriosRelacionados(p.categoria, p.id);
  const t = dict.tienda;
  const fotos = p.fotos.map((src, i) => ({
    src,
    alt: dict.accesorios.photoAlt.replace("{nombre}", p.nombre).replace("{n}", String(i + 1)),
  }));
  const precio = formatPrice(p.precio);
  const consulta = t.whatsappAsk.replace("{nombre}", p.nombre).replace("{precio}", precio);
  const categoria = nombreCategoria(p.categoria);

  return (
    <div className={cn(HOME_CONTAINER, "py-6 lg:py-10")}>
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href={`${RUTA_ACCESORIOS}#catalogo`} />}>
              {dict.header.navCatalog}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href={`${RUTA_ACCESORIOS}#${p.categoria}`} />}>
              {categoria}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="line-clamp-1">{p.nombre}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
        {/* Fotos */}
        <LightboxProvider images={fotos}>
          <div className="flex flex-col gap-3 lg:sticky lg:top-24 lg:self-start">
            {fotos[0] ? (
              <LightboxTrigger
                src={fotos[0].src}
                className={cn(
                  "relative aspect-square w-full overflow-hidden rounded-xl border border-border/60 bg-white",
                  p.agotado && "grayscale"
                )}
              >
                <Image
                  src={fotos[0].src}
                  alt={fotos[0].alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-contain"
                />
              </LightboxTrigger>
            ) : (
              <div className="flex aspect-square w-full items-center justify-center rounded-xl border border-border/60 bg-muted">
                <Package className="size-16 text-muted-foreground" strokeWidth={1} />
              </div>
            )}
            {fotos.length > 1 && (
              <ul className="grid grid-cols-4 gap-2 sm:grid-cols-5">
                {fotos.slice(1).map((f) => (
                  <li key={f.src}>
                    <LightboxTrigger
                      src={f.src}
                      className="relative block aspect-square w-full overflow-hidden rounded-lg border border-border/60 bg-white"
                    >
                      <Image src={f.src} alt={f.alt} fill sizes="120px" className="object-cover" />
                    </LightboxTrigger>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </LightboxProvider>

        {/* Datos y compra */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-primary/25 bg-secondary px-3 py-1 text-xs font-medium text-primary">
              {categoria}
            </span>
            <span
              className={cn(
                "rounded-full px-3 py-1 text-xs font-semibold",
                p.estado ? "bg-amber-100 text-amber-900" : "bg-emerald-100 text-emerald-900"
              )}
            >
              {p.estado ?? t.conditionNew}
            </span>
            <span className="font-mono-technical text-xs text-muted-foreground">
              {t.reference} {String(p.numero).padStart(3, "0")}
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {p.marca && (
              <span className="font-mono-technical text-xs uppercase tracking-wider text-muted-foreground">
                {p.marca}
              </span>
            )}
            <h1 className="font-heading text-2xl font-semibold leading-tight sm:text-3xl">{p.nombre}</h1>
            <p className="font-heading text-3xl font-bold text-primary">{precio}</p>
          </div>

          {p.descripcion && <p className="text-base leading-relaxed text-foreground/85">{p.descripcion}</p>}

          {p.agotado ? (
            <span className="rounded-lg bg-muted px-4 py-3 text-center font-semibold text-muted-foreground">
              {dict.accesorios.soldOut}
            </span>
          ) : (
            <AgregarAccesorioPanel
              producto={{
                id: p.id,
                slug: p.slug,
                nombre: p.nombre,
                precio: p.precio,
                foto: p.fotos[0] ?? null,
                stock: p.stock,
              }}
            />
          )}

          {whatsappNumero && (
            <a
              href={buildWhatsAppLink(whatsappNumero, consulta)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              <MessageCircle className="size-4" /> {t.askWhatsapp}
            </a>
          )}

          <ul className="flex flex-col gap-2 rounded-xl border border-border/60 bg-secondary/50 p-4 text-sm">
            <li className="flex items-start gap-2.5">
              <QrCode className="mt-0.5 size-4 shrink-0 text-primary" />
              {t.payInfo}
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
              {t.pickup}: {t.pickupDesc}
            </li>
          </ul>
        </div>
      </div>

      {relacionados.length > 0 && (
        <section className="mt-14 flex flex-col gap-5">
          <h2 className="border-b border-border pb-2 font-heading text-xl font-semibold">{t.related}</h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {relacionados.map((r) => (
              <li key={r.id}>
                <Link
                  href={`${RUTA_ACCESORIOS}/${r.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-border/60 bg-card shadow-elevation-sm transition-shadow hover:shadow-elevation-md"
                >
                  <span className="relative aspect-square w-full overflow-hidden bg-white">
                    {r.fotos[0] && (
                      <Image
                        src={r.fotos[0]}
                        alt={r.nombre}
                        fill
                        sizes="(min-width: 1024px) 18vw, 48vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </span>
                  <span className="flex flex-1 flex-col gap-1 p-3">
                    <span className="line-clamp-2 text-sm font-medium">{r.nombre}</span>
                    <span className="mt-auto font-heading font-bold text-primary">{formatPrice(r.precio)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-10">
        <Link href={`${RUTA_ACCESORIOS}#catalogo`} className="text-sm font-medium text-primary hover:underline">
          ← {t.backToCatalog}
        </Link>
      </div>
    </div>
  );
}

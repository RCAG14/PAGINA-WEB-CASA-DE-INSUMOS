import Image from "next/image";
import { Images, MessageCircle } from "lucide-react";
import { LightboxProvider, LightboxTrigger } from "@/components/site/image-lightbox";
import {
  ACCESORIOS,
  CATEGORIAS,
  WHATSAPP_ACCESORIOS,
  fotosDe,
  type Accesorio,
} from "@/data/accesorios";
import { formatPrice } from "@/lib/format";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { getDictionary } from "@/lib/i18n/locale";
import { HOME_CONTAINER } from "@/lib/layout";
import { buildWhatsAppLink, cn } from "@/lib/utils";

type Textos = Dictionary["accesorios"];

/**
 * Catálogo completo de /accesorios agrupado por categoría (orden de
 * CATEGORIAS en src/data/accesorios.ts). Arriba, una barra fija con las
 * categorías para saltar directo a cada grupo.
 */
export async function AccesoriosCatalogo() {
  const { dict } = await getDictionary();
  const t = dict.accesorios;

  const grupos = CATEGORIAS.map((c) => ({
    ...c,
    productos: ACCESORIOS.filter((p) => p.categoria === c.slug),
  })).filter((g) => g.productos.length > 0);

  return (
    <section id="catalogo" className="scroll-mt-20 bg-background">
      <div className={cn(HOME_CONTAINER, "flex flex-col gap-2 pt-12 lg:pt-16")}>
        <span className="font-mono-technical text-xs uppercase tracking-wider text-primary">
          {t.catalogEyebrow}
        </span>
        <h2 className="font-heading text-2xl font-semibold sm:text-3xl">{t.catalogTitle}</h2>
        <p className="text-base text-muted-foreground">{t.catalogDescription}</p>
      </div>

      {/* Barra de categorías: queda pegada debajo del navbar (h-19) al bajar. */}
      <nav
        aria-label={t.categoriesNav}
        className="sticky top-19 z-30 mt-6 border-y border-border bg-background/95 backdrop-blur-md"
      >
        <ul
          className={cn(
            HOME_CONTAINER,
            "flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          )}
        >
          {grupos.map((g) => (
            <li key={g.slug} className="shrink-0">
              <a
                href={`#${g.slug}`}
                className="flex items-center gap-1.5 rounded-full border border-primary/25 bg-secondary px-3.5 py-1.5 text-sm font-medium text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                {g.nombre}
                <span className="font-mono-technical text-xs opacity-70">{g.productos.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className={cn(HOME_CONTAINER, "flex flex-col gap-12 py-10 lg:gap-16 lg:py-12")}>
        {grupos.map((g) => (
          // scroll-mt: navbar (4.75rem) + barra de categorías (~3.75rem).
          <div key={g.slug} id={g.slug} className="flex scroll-mt-36 flex-col gap-5">
            <h3 className="flex items-baseline gap-3 border-b border-border pb-2 font-heading text-xl font-semibold sm:text-2xl">
              {g.nombre}
              <span className="font-mono-technical text-sm font-normal text-muted-foreground">
                {g.productos.length}
              </span>
            </h3>
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5 2xl:grid-cols-5">
              {g.productos.map((p) => (
                <li key={p.id} className="flex">
                  <TarjetaAccesorio producto={p} t={t} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function TarjetaAccesorio({ producto: p, t }: { producto: Accesorio; t: Textos }) {
  const fotos = fotosDe(p).map((src, i) => ({
    src,
    alt: t.photoAlt.replace("{nombre}", p.nombre).replace("{n}", String(i + 1)),
  }));
  const precio = formatPrice(p.precio);
  const mensaje = t.whatsappMessage.replace("{nombre}", p.nombre).replace("{precio}", precio);

  return (
    <article className="flex w-full flex-col overflow-hidden rounded-xl border border-border/60 bg-card shadow-elevation-sm transition-shadow hover:shadow-elevation-md">
      {fotos.length > 0 && (
        <LightboxProvider images={fotos}>
          <LightboxTrigger
            src={fotos[0].src}
            className={cn("group relative aspect-square w-full overflow-hidden bg-white", p.agotado && "grayscale")}
          >
            <Image
              src={fotos[0].src}
              alt={fotos[0].alt}
              fill
              sizes="(min-width: 1536px) 18vw, (min-width: 1024px) 23vw, (min-width: 768px) 31vw, 48vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
            />
            {fotos.length > 1 && (
              <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
                <Images className="size-3.5" />
                {fotos.length}
              </span>
            )}
          </LightboxTrigger>
        </LightboxProvider>
      )}

      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        {(p.marca || p.estado) && (
          <div className="flex flex-wrap items-center gap-1.5">
            {p.marca && (
              <span className="font-mono-technical text-[11px] uppercase tracking-wider text-muted-foreground">
                {p.marca}
              </span>
            )}
            {p.estado && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900">
                {p.estado}
              </span>
            )}
          </div>
        )}
        <h4 className="line-clamp-3 text-sm font-medium leading-snug text-foreground sm:text-base">
          {p.nombre}
        </h4>
        {p.descripcion && (
          <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {p.descripcion}
          </p>
        )}
        <p className="mt-auto font-heading text-lg font-bold text-primary sm:text-xl">{precio}</p>
        {p.agotado ? (
          <span className="rounded-lg bg-muted px-3 py-2.5 text-center text-sm font-semibold text-muted-foreground">
            {t.soldOut}
          </span>
        ) : (
          <a
            href={buildWhatsAppLink(WHATSAPP_ACCESORIOS, mensaje)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-2.5 text-center text-xs font-semibold text-primary-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/40 sm:text-sm"
          >
            <MessageCircle className="size-4 shrink-0" strokeWidth={2} />
            {t.orderCta}
          </a>
        )}
      </div>
    </article>
  );
}

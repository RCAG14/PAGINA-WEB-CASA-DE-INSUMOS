import Image from "next/image";
import Link from "next/link";
import { Package } from "lucide-react";
import { AgregarAccesorioBoton } from "@/components/site/agregar-accesorio";
import { CATEGORIAS } from "@/data/accesorios";
import { getAccesoriosPublicos, type AccesorioPublico } from "@/lib/data/accesorios";
import { formatPrice } from "@/lib/format";
import { RUTA_ACCESORIOS } from "@/lib/secciones";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { getDictionary } from "@/lib/i18n/locale";
import { HOME_CONTAINER } from "@/lib/layout";
import { cn } from "@/lib/utils";

type Textos = Dictionary["accesorios"];

/**
 * Catálogo completo de /accesorios agrupado por categoría (orden de
 * CATEGORIAS en src/data/accesorios.ts). Arriba, una barra fija con las
 * categorías para saltar directo a cada grupo.
 */
export async function AccesoriosCatalogo() {
  const [{ dict }, accesorios] = await Promise.all([getDictionary(), getAccesoriosPublicos()]);
  const t = dict.accesorios;
  const tienda = dict.tienda;

  const grupos = CATEGORIAS.map((c) => ({
    ...c,
    productos: accesorios.filter((p) => p.categoria === c.slug),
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
                  <TarjetaAccesorio producto={p} t={t} tienda={tienda} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function TarjetaAccesorio({
  producto: p,
  t,
  tienda,
}: {
  producto: AccesorioPublico;
  t: Textos;
  tienda: Dictionary["tienda"];
}) {
  const href = `${RUTA_ACCESORIOS}/${p.slug}`;
  const foto = p.fotos[0] ?? null;

  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-xl border border-border/60 bg-card shadow-elevation-sm transition-shadow hover:shadow-elevation-md">
      <Link
        href={href}
        aria-label={`${tienda.viewDetails}: ${p.nombre}`}
        className={cn("relative aspect-square w-full overflow-hidden bg-white", p.agotado && "grayscale")}
      >
        {foto ? (
          <Image
            src={foto}
            alt={t.photoAlt.replace("{nombre}", p.nombre).replace("{n}", "1")}
            fill
            sizes="(min-width: 1536px) 18vw, (min-width: 1024px) 23vw, (min-width: 768px) 31vw, 48vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
          />
        ) : (
          <Package className="absolute inset-0 m-auto size-10 text-muted-foreground" strokeWidth={1.2} />
        )}
      </Link>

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
          <Link href={href} className="transition-colors hover:text-primary">
            {p.nombre}
          </Link>
        </h4>
        {p.descripcion && (
          <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {p.descripcion}
          </p>
        )}
        <p className="mt-auto font-heading text-lg font-bold text-primary sm:text-xl">{formatPrice(p.precio)}</p>
        {p.agotado ? (
          <span className="rounded-lg bg-muted px-3 py-2 text-center text-sm font-semibold text-muted-foreground">
            {t.soldOut}
          </span>
        ) : (
          <AgregarAccesorioBoton
            producto={{ id: p.id, slug: p.slug, nombre: p.nombre, precio: p.precio, foto, stock: p.stock }}
          />
        )}
      </div>
    </article>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, BadgeCheck, Headphones, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LightboxProvider, LightboxTrigger } from "@/components/site/image-lightbox";
import { FOTOS_BANNER } from "@/data/accesorios";
import { getResumenAccesorios } from "@/lib/data/accesorios";
import { getDictionary } from "@/lib/i18n/locale";
import { HOME_CONTAINER } from "@/lib/layout";
import { cn } from "@/lib/utils";

const CHIP_ICONS = [BadgeCheck, ShieldCheck, MessageCircle];

/**
 * Banner de /accesorios: título, eslogan y un collage con fotos reales del
 * catálogo. En escritorio el collage va a la derecha; en celular es un carrusel
 * horizontal que se desliza con el dedo. Cada foto abre el visor.
 */
export async function AccesoriosHero() {
  const [{ dict }, resumen] = await Promise.all([getDictionary(), getResumenAccesorios()]);
  const t = dict.accesorios;

  const fotos = FOTOS_BANNER.map((src) => ({ src, alt: t.title }));
  const collage = fotos.slice(0, 5);

  return (
    <LightboxProvider images={fotos}>
      <section className="bg-blueprint-dark relative overflow-hidden border-b border-sidebar-foreground/10">
        <div
          className={cn(
            HOME_CONTAINER,
            "relative grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12 lg:py-16"
          )}
        >
          <div className="flex max-w-2xl flex-col gap-5 text-sidebar-foreground">
            <span className="flex items-center gap-3 font-mono-technical text-xs font-semibold uppercase tracking-wider">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent shadow-elevation-sm">
                <Headphones className="size-5 text-accent-foreground" strokeWidth={1.75} />
              </span>
              {t.eyebrow}
            </span>
            <div className="flex flex-col gap-3">
              <h1 className="text-pretty font-heading text-3xl font-bold leading-tight sm:text-4xl xl:text-5xl">
                {t.title}
              </h1>
              <p className="text-pretty font-heading text-lg font-semibold text-chart-4 sm:text-xl">
                {t.slogan}
              </p>
            </div>
            <p className="text-base leading-relaxed text-sidebar-foreground/80">{t.description}</p>

            <ul className="flex flex-wrap gap-2">
              {t.chips.map((chip, i) => {
                const Icon = CHIP_ICONS[i] ?? BadgeCheck;
                return (
                  <li
                    key={chip}
                    className="flex items-center gap-1.5 rounded-full border border-sidebar-foreground/20 bg-sidebar-foreground/10 px-3 py-1.5 text-sm"
                  >
                    <Icon className="size-4 text-chart-4" strokeWidth={1.75} />
                    {chip}
                  </li>
                );
              })}
            </ul>

            <div className="mt-1 flex flex-wrap gap-3">
              <Button
                render={<Link href="#catalogo" />}
                nativeButton={false}
                size="lg"
                variant="secondary"
                className="shadow-elevation-md"
              >
                {t.ctaCatalog} · {resumen.total} {t.productsLabel}
                <ArrowDown className="size-4" />
              </Button>
              <Button
                render={<Link href="#stand" />}
                nativeButton={false}
                size="lg"
                variant="outline"
                className="border-2 border-sidebar-foreground bg-sidebar-foreground/10 text-sidebar-foreground backdrop-blur-sm hover:bg-sidebar-foreground/20"
              >
                <MapPin className="size-4" />
                {t.ctaStand}
              </Button>
            </div>
          </div>

          {/* Escritorio/tablet ancha: collage 1 grande + 4 chicas. */}
          <div className="hidden h-[26rem] grid-cols-4 grid-rows-2 gap-3 md:grid xl:h-[30rem]">
            {collage.map((foto, i) => (
              <LightboxTrigger
                key={foto.src}
                src={foto.src}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border border-sidebar-foreground/15 bg-white shadow-elevation-md",
                  i === 0 && "col-span-2 row-span-2"
                )}
              >
                <Image
                  src={foto.src}
                  alt={foto.alt}
                  fill
                  preload={i === 0}
                  sizes={i === 0 ? "(min-width: 1024px) 26vw, 50vw" : "(min-width: 1024px) 13vw, 25vw"}
                  className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                />
              </LightboxTrigger>
            ))}
          </div>

          {/* Celular: carrusel deslizable (scroll-snap) con todas las fotos del banner. */}
          <ul
            className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:px-6 md:hidden [&::-webkit-scrollbar]:hidden"
            aria-label={t.title}
          >
            {fotos.map((foto, i) => (
              <li key={foto.src} className="w-[72%] shrink-0 snap-center sm:w-[45%]">
                <LightboxTrigger
                  src={foto.src}
                  className="relative aspect-square w-full overflow-hidden rounded-2xl border border-sidebar-foreground/15 bg-white shadow-elevation-md"
                >
                  <Image
                    src={foto.src}
                    alt={foto.alt}
                    fill
                    preload={i === 0}
                    sizes="(min-width: 640px) 45vw, 72vw"
                    className="object-cover"
                  />
                </LightboxTrigger>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </LightboxProvider>
  );
}

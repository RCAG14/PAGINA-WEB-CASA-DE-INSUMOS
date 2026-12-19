import { ExternalLink, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/site/scroll-reveal";
import { STAND } from "@/data/accesorios";
import { getNumeroWhatsappPrincipal } from "@/lib/data/contacto";
import { getDictionary } from "@/lib/i18n/locale";
import { HOME_CONTAINER } from "@/lib/layout";
import { buildWhatsAppLink, cn } from "@/lib/utils";

/** Ubicación del stand de accesorios: dirección + mapa de Google Maps embebido. */
export async function AccesoriosStand() {
  const [{ dict }, whatsappNumero] = await Promise.all([getDictionary(), getNumeroWhatsappPrincipal()]);
  const t = dict.accesorios;

  return (
    <section id="stand" className="scroll-mt-20 border-b border-border bg-muted/40">
      <div
        className={cn(
          HOME_CONTAINER,
          "grid gap-6 py-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-stretch lg:gap-10 lg:py-16"
        )}
      >
        <ScrollReveal className="flex flex-col justify-center gap-4">
          <span className="font-mono-technical text-xs uppercase tracking-wider text-primary">
            {t.standEyebrow}
          </span>
          <h2 className="text-balance font-heading text-2xl font-semibold sm:text-3xl">
            {t.standTitle.replace("{nombre}", STAND.nombre)}
          </h2>
          <div className="flex items-start gap-3 rounded-xl border border-border/60 bg-card p-4 shadow-elevation-sm">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <MapPin className="size-5" strokeWidth={1.75} />
            </span>
            <address className="flex flex-col gap-0.5 not-italic">
              <span className="font-heading text-base font-semibold">{STAND.nombre}</span>
              {STAND.detalle && <span className="text-sm text-foreground/85">{STAND.detalle}</span>}
              <span className="text-sm text-muted-foreground">{STAND.ciudad}</span>
            </address>
          </div>
          <p className="text-base leading-relaxed text-foreground/80">{t.standDescription}</p>
          <div className="flex flex-wrap gap-3">
            <Button
              render={<a href={STAND.mapaLink} target="_blank" rel="noopener noreferrer" />}
              nativeButton={false}
              size="lg"
            >
              <MapPin className="size-4" />
              {t.standMapLink}
              <ExternalLink className="size-3.5 opacity-70" />
            </Button>
            {whatsappNumero && (
              <Button
                render={
                  <a
                    href={buildWhatsAppLink(whatsappNumero, dict.homeLanding.contactMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                nativeButton={false}
                size="lg"
                variant="outline"
              >
                <MessageCircle className="size-4" />
                WhatsApp
              </Button>
            )}
          </div>
        </ScrollReveal>

        <div className="min-h-72 overflow-hidden rounded-2xl border border-border/60 bg-card shadow-elevation-sm sm:min-h-96">
          <iframe
            src={STAND.mapaEmbedUrl}
            title={t.standMapTitle}
            loading="lazy"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-full min-h-72 w-full border-0 sm:min-h-96"
          />
        </div>
      </div>
    </section>
  );
}

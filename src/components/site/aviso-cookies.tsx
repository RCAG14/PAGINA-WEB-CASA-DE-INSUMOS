"use client";

import { useState, useSyncExternalStore } from "react";
import { Cookie } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n/locale-context";

const COOKIE = "cdi-cookies";

const sinSuscripcion = () => () => {};
const yaAceptoCookies = () => document.cookie.split("; ").some((c) => c.startsWith(`${COOKIE}=`));

/**
 * Aviso de cookies del sitio público. La página solo usa cookies propias y
 * necesarias (idioma, sesión, cupón de la ruleta); el carrito va en
 * localStorage. Al aceptar se recuerda por un año.
 */
export function AvisoCookies() {
  const { dict } = useI18n();
  const t = dict.cookies;
  // En el servidor se asume "ya aceptó" para no pintar el aviso y luego quitarlo.
  const aceptado = useSyncExternalStore(sinSuscripcion, yaAceptoCookies, () => true);
  const [cerrado, setCerrado] = useState(false);

  if (aceptado || cerrado) return null;

  return (
    <div
      role="region"
      aria-label={t.label}
      className="fixed inset-x-3 bottom-3 z-[45] mx-auto flex max-w-3xl flex-col gap-3 rounded-xl border border-border bg-card/95 p-4 text-sm text-foreground shadow-elevation-lg backdrop-blur-md sm:flex-row sm:items-center"
    >
      <Cookie className="hidden size-6 shrink-0 text-primary sm:block" />
      <p className="flex-1 text-foreground/85">{t.text}</p>
      <Button
        type="button"
        className="shrink-0"
        onClick={() => {
          document.cookie = `${COOKIE}=1; Max-Age=${60 * 60 * 24 * 365}; Path=/; SameSite=Lax`;
          setCerrado(true);
        }}
      >
        {t.accept}
      </Button>
    </div>
  );
}

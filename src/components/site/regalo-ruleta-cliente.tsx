"use client";

import Link from "next/link";
import { useRef, useState, useTransition, type FormEvent } from "react";
import { Gift, PartyPopper, RotateCw, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { girarRuletaAction, validarCuponAction } from "@/app/(landing)/accesorios/actions";
import { useI18n } from "@/lib/i18n/locale-context";
import { CASILLAS_RULETA, type PremioClave, type ResultadoGiro } from "@/lib/ruleta";
import { RUTA_ACCESORIOS } from "@/lib/secciones";
import { cn } from "@/lib/utils";

export interface EstadoInicialRegalo {
  /** Hay un cupón válido guardado en la cookie. */
  conCupon: boolean;
  girosRestantes: number;
  premio: PremioClave | null;
}

type Fase =
  | { tipo: "cupon" }
  | { tipo: "ruleta"; girosRestantes: number }
  | { tipo: "reintentar"; girosRestantes: number }
  | { tipo: "gano"; premio: PremioClave }
  | { tipo: "sin_premio" };

function faseInicial(e: EstadoInicialRegalo): Fase {
  if (e.premio) return { tipo: "gano", premio: e.premio };
  if (e.conCupon && e.girosRestantes > 0) return { tipo: "ruleta", girosRestantes: e.girosRestantes };
  return { tipo: "cupon" };
}

const N = CASILLAS_RULETA.length;
const GRADOS = 360 / N;
const COLORES: Record<ResultadoGiro, string> = {
  envio_gratis: "#b91c1c",
  descuento_15: "#15803d",
  descuento_5: "#b45309",
  reintentar: "#f8fafc",
};

/** Ruleta del regalo: botón flotante → cupón → giro(s) → premio sorpresa. */
export function RegaloRuletaCliente({ inicial }: { inicial: EstadoInicialRegalo }) {
  const { dict } = useI18n();
  const t = dict.regalo;
  const [abierto, setAbierto] = useState(false);
  const [fase, setFase] = useState<Fase>(() => faseInicial(inicial));
  const [codigo, setCodigo] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [rotacion, setRotacion] = useState(0);
  const [girando, setGirando] = useState(false);
  const [pending, startTransition] = useTransition();
  const rotacionRef = useRef(0);

  const textoError = (motivo: string) =>
    (t.errors as Record<string, string>)[motivo] ?? t.errors.generic;

  function validar(e: FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      try {
        const r = await validarCuponAction(codigo);
        if (!r.ok) return setError(textoError(r.motivo));
        if (r.premio) return setFase({ tipo: "gano", premio: r.premio });
        setFase({ tipo: "ruleta", girosRestantes: r.maxGiros - r.girosHechos });
      } catch {
        setError(t.errors.generic);
      }
    });
  }

  function girar() {
    setError(null);
    setGirando(true);
    startTransition(async () => {
      try {
        const r = await girarRuletaAction();
        if (!r.ok) {
          setGirando(false);
          if (r.motivo === "ya_gano" || r.motivo === "agotado") setFase({ tipo: "sin_premio" });
          return setError(textoError(r.motivo));
        }

        // Elige una de las casillas con ese resultado y gira hasta dejarla bajo la flecha.
        const opciones = CASILLAS_RULETA.flatMap((c, i) => (c === r.resultado ? [i] : []));
        const casilla = opciones[Math.floor(Math.random() * opciones.length)];
        const jitter = (Math.random() - 0.5) * (GRADOS * 0.6);
        const destino = (360 - (casilla * GRADOS + GRADOS / 2) + jitter + 360) % 360;
        const actual = rotacionRef.current;
        const siguiente = actual + 360 * 6 + ((destino - (actual % 360) + 360) % 360);
        rotacionRef.current = siguiente;
        setRotacion(siguiente);

        window.setTimeout(() => {
          setGirando(false);
          if (r.resultado !== "reintentar") setFase({ tipo: "gano", premio: r.resultado });
          else if (r.girosRestantes > 0) setFase({ tipo: "reintentar", girosRestantes: r.girosRestantes });
          else setFase({ tipo: "sin_premio" });
        }, 4300);
      } catch {
        setGirando(false);
        setError(t.errors.generic);
      }
    });
  }

  const enRuleta = fase.tipo === "ruleta" || fase.tipo === "reintentar";
  const girosRestantes = enRuleta ? fase.girosRestantes : 0;

  return (
    <>
      <button
        type="button"
        onClick={() => setAbierto(true)}
        aria-label={t.open}
        className="group fixed bottom-5 right-5 z-40 flex size-16 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-red-600 to-red-800 text-white shadow-elevation-lg transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-400/60 sm:bottom-6 sm:right-6"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-red-500/40 motion-reduce:hidden" />
        <Gift className="relative size-7 transition-transform group-hover:-rotate-12 motion-safe:animate-bounce" />
        <span className="absolute -top-1 -right-1 flex size-6 items-center justify-center rounded-full bg-amber-400 text-xs text-red-900 shadow">
          ★
        </span>
      </button>

      <Dialog open={abierto} onOpenChange={(v) => !girando && setAbierto(v)}>
        <DialogContent className="max-h-[92vh] overflow-y-auto border-red-200 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-heading text-xl text-red-700">
              <Gift className="size-5" /> {t.title}
            </DialogTitle>
            {fase.tipo === "cupon" && <DialogDescription>{t.intro}</DialogDescription>}
          </DialogHeader>

          {fase.tipo === "cupon" && (
            <form onSubmit={validar} className="flex flex-col gap-3">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="cupon-regalo">{t.couponLabel}</Label>
                <Input
                  id="cupon-regalo"
                  required
                  autoComplete="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                  placeholder={t.couponPlaceholder}
                  value={codigo}
                  onChange={(e) => setCodigo(e.target.value.toUpperCase())}
                  className="font-mono-technical tracking-wider uppercase"
                />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <Button type="submit" size="lg" disabled={pending} className="bg-red-700 hover:bg-red-800">
                {pending ? t.validating : t.validate}
              </Button>
            </form>
          )}

          {enRuleta && (
            <div className="flex flex-col items-center gap-4">
              <Rueda rotacion={rotacion} etiquetas={t.slices} />
              {fase.tipo === "reintentar" && !girando && (
                <div className="text-center">
                  <p className="font-heading text-lg font-semibold">{t.retryTitle}</p>
                  <p className="text-sm text-muted-foreground">{t.retryDesc}</p>
                </div>
              )}
              <p className="text-xs text-muted-foreground">
                {girosRestantes === 1 ? t.spinLeft : t.spinsLeft.replace("{n}", String(girosRestantes))}
              </p>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <Button
                type="button"
                size="lg"
                onClick={girar}
                disabled={girando || pending}
                className="w-full gap-2 bg-red-700 hover:bg-red-800"
              >
                <RotateCw className={cn("size-4", girando && "animate-spin")} />
                {girando ? t.spinning : fase.tipo === "reintentar" ? t.spinAgain : t.spin}
              </Button>
            </div>
          )}

          {fase.tipo === "gano" && (
            <div className="flex flex-col items-center gap-3 py-2 text-center">
              <span className="flex size-16 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                <PartyPopper className="size-8" />
              </span>
              <p className="font-heading text-2xl font-bold text-red-700">
                {t.wonTitle.replace("{premio}", t.prizes[fase.premio])}
              </p>
              <p className="text-sm text-muted-foreground">{t.wonDesc}</p>
              <Link
                href={`${RUTA_ACCESORIOS}#catalogo`}
                onClick={() => setAbierto(false)}
                className={buttonVariants({ size: "lg", className: "mt-1 w-full gap-2" })}
              >
                <Sparkles className="size-4" /> {t.goShopping}
              </Link>
            </div>
          )}

          {fase.tipo === "sin_premio" && (
            <div className="flex flex-col items-center gap-3 py-2 text-center">
              <p className="font-heading text-xl font-semibold">{t.noPrizeTitle}</p>
              <p className="text-sm text-muted-foreground">{t.noPrizeDesc}</p>
              <Button type="button" variant="outline" onClick={() => setAbierto(false)}>
                {t.close}
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

/** Ruleta en SVG: casillas iguales (no revelan probabilidades) y flecha arriba. */
function Rueda({
  rotacion,
  etiquetas,
}: {
  rotacion: number;
  etiquetas: Record<ResultadoGiro, string>;
}) {
  const R = 100;
  const punto = (grados: number, radio: number) => {
    const rad = ((grados - 90) * Math.PI) / 180;
    return [R + radio * Math.cos(rad), R + radio * Math.sin(rad)];
  };

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[18rem]">
      {/* Flecha */}
      <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1">
        <div className="h-0 w-0 border-x-[14px] border-t-[24px] border-x-transparent border-t-amber-400 drop-shadow" />
      </div>
      <svg
        viewBox="0 0 200 200"
        className="size-full drop-shadow-lg"
        style={{
          transform: `rotate(${rotacion}deg)`,
          transition: "transform 4.2s cubic-bezier(0.12, 0.8, 0.18, 1)",
        }}
        role="img"
        aria-label="Ruleta"
      >
        <circle cx={R} cy={R} r={R} fill="#7f1d1d" />
        {CASILLAS_RULETA.map((c, i) => {
          const a0 = i * GRADOS;
          const a1 = a0 + GRADOS;
          const [x0, y0] = punto(a0, 94);
          const [x1, y1] = punto(a1, 94);
          const [tx, ty] = punto(a0 + GRADOS / 2, 62);
          const oscuro = c !== "reintentar";
          return (
            <g key={i}>
              <path
                d={`M${R},${R} L${x0},${y0} A94,94 0 0,1 ${x1},${y1} Z`}
                fill={COLORES[c]}
                stroke="#fde68a"
                strokeWidth="1.2"
              />
              <text
                x={tx}
                y={ty}
                fill={oscuro ? "#fff" : "#7f1d1d"}
                fontSize="10"
                fontWeight="700"
                textAnchor="middle"
                dominantBaseline="middle"
                transform={`rotate(${a0 + GRADOS / 2}, ${tx}, ${ty})`}
              >
                {etiquetas[c]}
              </text>
            </g>
          );
        })}
        {/* Luces del borde */}
        {Array.from({ length: 16 }, (_, i) => {
          const [x, y] = punto(i * 22.5, 97);
          return <circle key={i} cx={x} cy={y} r="2.2" fill={i % 2 ? "#fde68a" : "#fff"} />;
        })}
        <circle cx={R} cy={R} r="16" fill="#fde68a" stroke="#7f1d1d" strokeWidth="3" />
        <text x={R} y={R + 1} textAnchor="middle" dominantBaseline="middle" fontSize="14">
          🎁
        </text>
      </svg>
    </div>
  );
}

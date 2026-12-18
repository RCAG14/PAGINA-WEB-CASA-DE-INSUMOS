"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { useI18n } from "@/lib/i18n/locale-context";
import { cn } from "@/lib/utils";

export type LightboxImage = { src: string; alt: string };

/**
 * Visor de fotos a pantalla completa, compartido por las fichas de cajas y la
 * página de accesorios.
 *
 * Uso: envolver con `<LightboxProvider images={[...]}>` y marcar cada foto
 * tocable con `<LightboxTrigger src="...">`. Las flechas recorren todas las
 * fotos del provider. Un trigger sin provider abre solo su propia foto.
 *
 * Zoom: pellizcar (celular), rueda del mouse o clic/toque sobre la foto.
 * Con zoom se arrastra para mover; sin zoom, deslizar cambia de foto.
 * Cierra con la X, Esc o el botón atrás del teclado.
 */

const MIN_SCALE = 1;
const MAX_SCALE = 4;
const TAP_SCALE = 2.5;
const TAP_TOLERANCE = 6;
const SWIPE_THRESHOLD = 60;

type View = { scale: number; x: number; y: number };
const RESET: View = { scale: 1, x: 0, y: 0 };

type LightboxContextValue = { openAt: (src: string) => void };
const LightboxContext = createContext<LightboxContextValue | null>(null);

export function LightboxProvider({
  images,
  children,
}: {
  images: LightboxImage[];
  children: ReactNode;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const value = useMemo<LightboxContextValue>(
    () => ({
      openAt: (src) => {
        const i = images.findIndex((img) => img.src === src);
        setOpenIndex(i === -1 ? 0 : i);
      },
    }),
    [images]
  );

  return (
    <LightboxContext.Provider value={value}>
      {children}
      {openIndex !== null && images.length > 0 && (
        <ImageLightbox
          images={images}
          startIndex={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </LightboxContext.Provider>
  );
}

/** Botón que envuelve una foto y abre el visor en ella. */
export function LightboxTrigger({
  src,
  alt,
  className,
  children,
}: {
  src: string;
  /** Solo se usa si no hay provider (visor de una sola foto). */
  alt?: string;
  className?: string;
  children: ReactNode;
}) {
  const ctx = useContext(LightboxContext);
  const { dict } = useI18n();
  const [solo, setSolo] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => (ctx ? ctx.openAt(src) : setSolo(true))}
        aria-label={dict.lightbox.open}
        className={cn(
          "block cursor-zoom-in outline-none focus-visible:ring-4 focus-visible:ring-primary/40",
          className
        )}
      >
        {children}
      </button>
      {!ctx && solo && (
        <ImageLightbox
          images={[{ src, alt: alt ?? "" }]}
          startIndex={0}
          onClose={() => setSolo(false)}
        />
      )}
    </>
  );
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

/** Punto de pantalla relativo al centro del elemento. */
function relPoint(el: HTMLElement | null, clientX: number, clientY: number) {
  if (!el) return { x: 0, y: 0 };
  const rect = el.getBoundingClientRect();
  return { x: clientX - rect.left - rect.width / 2, y: clientY - rect.top - rect.height / 2 };
}

type Gesture =
  | { type: "pan"; startX: number; startY: number; start: View; moved: boolean }
  | { type: "pinch"; startDist: number; cx: number; cy: number; start: View };

function ImageLightbox({
  images,
  startIndex,
  onClose,
}: {
  images: LightboxImage[];
  startIndex: number;
  onClose: () => void;
}) {
  const { dict } = useI18n();
  const t = dict.lightbox;
  const [index, setIndex] = useState(startIndex);
  const [view, setViewState] = useState<View>(RESET);
  // Sin transición mientras el dedo/mouse arrastra, para que siga al gesto sin retraso.
  const [dragging, setDragging] = useState(false);
  const viewRef = useRef<View>(RESET);
  const stageRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<Gesture | null>(null);
  const total = images.length;
  const current = images[index];

  const setView = useCallback((v: View) => {
    viewRef.current = v;
    setViewState(v);
  }, []);

  /** Limita el desplazamiento para que la foto no se salga de la pantalla. */
  const clampView = useCallback((v: View): View => {
    const el = stageRef.current;
    if (!el || v.scale <= MIN_SCALE) return RESET;
    const maxX = ((v.scale - 1) * el.clientWidth) / 2;
    const maxY = ((v.scale - 1) * el.clientHeight) / 2;
    return { scale: v.scale, x: clamp(v.x, -maxX, maxX), y: clamp(v.y, -maxY, maxY) };
  }, []);

  /** Zoom manteniendo fijo el punto (px, py), relativo al centro del visor. */
  const zoomTo = useCallback(
    (nextScale: number, px = 0, py = 0, from: View = viewRef.current) => {
      const scale = clamp(nextScale, MIN_SCALE, MAX_SCALE);
      const ratio = scale / from.scale;
      setView(
        clampView({ scale, x: px - (px - from.x) * ratio, y: py - (py - from.y) * ratio })
      );
    },
    [clampView, setView]
  );

  const goTo = useCallback(
    (i: number) => {
      setIndex(((i % total) + total) % total);
      setView(RESET);
    },
    [total, setView]
  );

  // Bloquea el scroll de la página, enfoca la X y devuelve el foco al cerrar.
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, []);

  // Teclado: Esc cierra, flechas cambian de foto, +/- hacen zoom.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight" && total > 1) goTo(index + 1);
      else if (e.key === "ArrowLeft" && total > 1) goTo(index - 1);
      else if (e.key === "+" || e.key === "=") zoomTo(viewRef.current.scale * 1.5);
      else if (e.key === "-") zoomTo(viewRef.current.scale / 1.5);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo, index, onClose, total, zoomTo]);

  // Rueda del mouse: listener nativo no pasivo para poder evitar el scroll.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    function onWheel(e: WheelEvent) {
      e.preventDefault();
      const p = relPoint(el, e.clientX, e.clientY);
      zoomTo(viewRef.current.scale * Math.exp(-e.deltaY * 0.0015), p.x, p.y);
    }
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomTo]);

  function startGesture() {
    const pts = [...pointers.current.values()];
    if (pts.length >= 2) {
      const [a, b] = pts;
      const c = relPoint(stageRef.current, (a.x + b.x) / 2, (a.y + b.y) / 2);
      gesture.current = {
        type: "pinch",
        startDist: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        cx: c.x,
        cy: c.y,
        start: viewRef.current,
      };
    } else if (pts.length === 1) {
      gesture.current = {
        type: "pan",
        startX: pts[0].x,
        startY: pts[0].y,
        start: viewRef.current,
        moved: false,
      };
    } else {
      gesture.current = null;
    }
  }

  function onPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    setDragging(true);
    startGesture();
  }

  function onPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    if (!g) return;

    if (g.type === "pinch") {
      const [a, b] = [...pointers.current.values()];
      if (!a || !b) return;
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      zoomTo((g.start.scale * dist) / g.startDist, g.cx, g.cy, g.start);
      return;
    }

    const dx = e.clientX - g.startX;
    const dy = e.clientY - g.startY;
    if (Math.abs(dx) > TAP_TOLERANCE || Math.abs(dy) > TAP_TOLERANCE) g.moved = true;
    if (g.start.scale > MIN_SCALE) {
      setView(clampView({ ...g.start, x: g.start.x + dx, y: g.start.y + dy }));
    } else if (total > 1) {
      // Sin zoom: la foto sigue al dedo en horizontal para anticipar el cambio.
      setViewState({ scale: 1, x: dx, y: 0 });
    }
  }

  function onPointerUp(e: ReactPointerEvent<HTMLDivElement>) {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.delete(e.pointerId);
    const g = gesture.current;

    if (g?.type === "pan" && pointers.current.size === 0) {
      const dx = e.clientX - g.startX;
      if (!g.moved && e.type === "pointerup") {
        // Toque/clic sin arrastrar: alterna el zoom en ese punto.
        if (viewRef.current.scale > MIN_SCALE) setView(RESET);
        else {
          const p = relPoint(stageRef.current, e.clientX, e.clientY);
          zoomTo(TAP_SCALE, p.x, p.y);
        }
      } else if (g.start.scale <= MIN_SCALE && total > 1 && Math.abs(dx) > SWIPE_THRESHOLD) {
        goTo(index + (dx < 0 ? 1 : -1));
      } else if (viewRef.current.scale <= MIN_SCALE) {
        setView(RESET);
      }
    }

    if (pointers.current.size === 0) {
      gesture.current = null;
      setDragging(false);
      if (viewRef.current.scale < 1.05) setView(RESET);
    } else {
      // Quedó un dedo tras pellizcar: sigue como arrastre sin saltos.
      startGesture();
      if (gesture.current?.type === "pan") gesture.current.moved = true;
    }
  }

  const zoomed = view.scale > MIN_SCALE;
  const iconButton =
    "flex size-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40 disabled:opacity-40";

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.dialogLabel}
      className="fixed inset-0 z-[100] flex flex-col bg-black/95 text-white animate-in fade-in-0 duration-200"
    >
      {/* Barra superior: contador, zoom y cerrar. */}
      <div className="relative z-10 flex items-center justify-between gap-2 px-3 py-3 sm:px-5">
        <span className="font-mono-technical text-sm text-white/80" aria-live="polite">
          {total > 1 ? `${index + 1} / ${total}` : ""}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => zoomTo(view.scale / 1.5)}
            disabled={!zoomed}
            aria-label={t.zoomOut}
            className={cn(iconButton, "hidden sm:flex")}
          >
            <ZoomOut className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => zoomTo(view.scale * 1.5)}
            disabled={view.scale >= MAX_SCALE}
            aria-label={t.zoomIn}
            className={cn(iconButton, "hidden sm:flex")}
          >
            <ZoomIn className="size-5" />
          </button>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className={iconButton}
          >
            <X className="size-6" />
          </button>
        </div>
      </div>

      {/* Área de la foto: recibe los gestos (touch-action none = sin zoom del navegador). */}
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={cn(
          "relative flex-1 touch-none select-none overflow-hidden",
          zoomed ? (dragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in"
        )}
      >
        <div
          className={cn(
            "absolute inset-0 will-change-transform",
            !dragging && "transition-transform duration-200 ease-out motion-reduce:transition-none"
          )}
          style={{ transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})` }}
        >
          <Image
            key={current.src}
            src={current.src}
            alt={current.alt}
            fill
            sizes="100vw"
            draggable={false}
            className="pointer-events-none object-contain"
          />
        </div>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              onPointerDown={(e) => e.stopPropagation()}
              aria-label={t.previous}
              className={cn(iconButton, "absolute left-2 top-1/2 -translate-y-1/2 sm:left-5 sm:size-12")}
            >
              <ChevronLeft className="size-6" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              onPointerDown={(e) => e.stopPropagation()}
              aria-label={t.next}
              className={cn(iconButton, "absolute right-2 top-1/2 -translate-y-1/2 sm:right-5 sm:size-12")}
            >
              <ChevronRight className="size-6" />
            </button>
          </>
        )}
      </div>

      {/* Pie: descripción de la foto y ayuda de gestos. */}
      <div className="relative z-10 flex flex-col items-center gap-1 px-4 py-3 text-center">
        {current.alt && <p className="line-clamp-2 max-w-2xl text-sm text-white/90">{current.alt}</p>}
        <p className="text-xs text-white/50">{t.hint}</p>
      </div>
    </div>,
    document.body
  );
}

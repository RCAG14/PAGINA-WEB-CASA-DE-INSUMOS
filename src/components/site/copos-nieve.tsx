/**
 * Copos de nieve cayendo sobre el sitio público (decoración navideña).
 * Solo CSS: no bloquea clics (pointer-events-none), se oculta si el visitante
 * pidió menos movimiento y usa posiciones fijas por índice para que el HTML
 * del servidor y el del navegador coincidan. Se prende/apaga desde el panel
 * (Accesorios → Ruleta y decoración).
 */
const COPOS = Array.from({ length: 28 }, (_, i) => {
  // Valores pseudoaleatorios pero deterministas.
  const r = (n: number) => ((i * 9301 + n * 49297) % 233280) / 233280;
  return {
    left: `${(r(1) * 100).toFixed(2)}%`,
    size: 8 + Math.round(r(2) * 12),
    duration: 9 + r(3) * 10,
    delay: -r(4) * 18,
    drift: Math.round((r(5) - 0.5) * 80),
    opacity: 0.45 + r(6) * 0.45,
    glyph: i % 3 === 0 ? "❅" : i % 3 === 1 ? "❆" : "•",
  };
});

export function CoposNieve() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden motion-reduce:hidden"
    >
      {COPOS.map((c, i) => (
        <span
          key={i}
          className="copo-nieve absolute -top-6 select-none text-sky-200 drop-shadow-[0_0_2px_rgba(15,60,90,0.45)]"
          style={
            {
              left: c.left,
              fontSize: c.size,
              opacity: c.opacity,
              animationDuration: `${c.duration}s`,
              animationDelay: `${c.delay}s`,
              "--copo-drift": `${c.drift}px`,
            } as React.CSSProperties
          }
        >
          {c.glyph}
        </span>
      ))}
    </div>
  );
}

/**
 * Ruleta del regalo (/accesorios): premios y probabilidades.
 * Sin dependencias de servidor: lo usan el panel, la ruleta y el checkout.
 *
 * Las probabilidades NUNCA se muestran al cliente: solo el panel las ve.
 */

export const PREMIOS = {
  envio_gratis: { etiqueta: "Envío gratis", tipo: "envio", porcentaje: 0 },
  descuento_15: { etiqueta: "15% de descuento", tipo: "descuento", porcentaje: 15 },
  descuento_5: { etiqueta: "5% de descuento", tipo: "descuento", porcentaje: 5 },
} as const;

export type PremioClave = keyof typeof PREMIOS;
export type ResultadoGiro = PremioClave | "reintentar";

export function esPremio(valor: string | null | undefined): valor is PremioClave {
  return !!valor && valor in PREMIOS;
}

export interface ConfigRuleta {
  /** Si está apagada, el botón del regalo no aparece. */
  activa: boolean;
  /** Probabilidades del PRIMER giro, en % (el resto es "vuelve a intentarlo"). */
  envioGratis: number;
  descuento15: number;
  descuento5: number;
  /** Puntos que sube CADA premio en cada giro siguiente (2.º, 3.º...). */
  incremento: number;
  /** Giros máximos por cupón (se sigue girando solo mientras salga "vuelve a intentarlo"). */
  maxGiros: number;
}

export const CONFIG_RULETA_POR_DEFECTO: ConfigRuleta = {
  activa: true,
  envioGratis: 1,
  descuento15: 4,
  descuento5: 15,
  incremento: 2.5,
  maxGiros: 3,
};

/** Probabilidades (en %) de un giro: el n.º 1 usa la base y cada siguiente suma `incremento`. */
export function probabilidadesGiro(config: ConfigRuleta, numeroGiro: number) {
  const extra = Math.max(0, numeroGiro - 1) * config.incremento;
  const envio_gratis = Math.max(0, config.envioGratis + extra);
  const descuento_15 = Math.max(0, config.descuento15 + extra);
  const descuento_5 = Math.max(0, config.descuento5 + extra);
  const premios = envio_gratis + descuento_15 + descuento_5;
  // Si los premios pasaran de 100 %, se reparten proporcionalmente.
  const escala = premios > 100 ? 100 / premios : 1;
  const p = {
    envio_gratis: envio_gratis * escala,
    descuento_15: descuento_15 * escala,
    descuento_5: descuento_5 * escala,
  };
  return { ...p, reintentar: Math.max(0, 100 - (p.envio_gratis + p.descuento_15 + p.descuento_5)) };
}

/** Elige un resultado con un número aleatorio en [0, 1). */
export function sortearResultado(
  config: ConfigRuleta,
  numeroGiro: number,
  aleatorio: number
): ResultadoGiro {
  const p = probabilidadesGiro(config, numeroGiro);
  let acumulado = 0;
  const tirada = aleatorio * 100;
  for (const clave of ["envio_gratis", "descuento_15", "descuento_5"] as const) {
    acumulado += p[clave];
    if (tirada < acumulado) return clave;
  }
  return "reintentar";
}

/**
 * Casillas que se ven en la ruleta (todas del mismo tamaño, así no se
 * adivinan las probabilidades). El índice es la casilla donde se detiene.
 */
export const CASILLAS_RULETA: ResultadoGiro[] = [
  "descuento_5",
  "reintentar",
  "descuento_15",
  "reintentar",
  "envio_gratis",
  "reintentar",
  "descuento_5",
  "reintentar",
];

export const COOKIE_CUPON = "cdi-cupon";

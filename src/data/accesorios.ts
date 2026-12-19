/**
 * Ajustes fijos de "Ventas por menor de accesorios" (/accesorios): stand,
 * categorías y fotos del banner.
 *
 * El número de WhatsApp NO va aquí: es el mismo de toda la página y se edita en
 * /admin/configuracion/contacto (ver getNumeroWhatsappPrincipal).
 *
 * Los PRODUCTOS (nombre, precio, stock, fotos, estado) viven en la base de
 * datos y se editan en /admin/accesorios. Ver src/lib/data/accesorios.ts.
 */

export const STAND = {
  nombre: "Galería Ganesha",
  /** Número de stand, piso o referencia. Vacío = no se muestra. */
  detalle: "",
  ciudad: "La Paz, Bolivia",
  /** src del iframe de Google Maps > Compartir > Insertar un mapa. */
  mapaEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4737.17175035488!2d-68.13606639999999!3d-16.4956572!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x915f210015b255e7%3A0xa71f67aedd93a16c!2sGaler%C3%ADa%20Ganesha!5e1!3m2!1ses-419!2sbo!4v1797518046195!5m2!1ses-419!2sbo",
  mapaLink:
    "https://www.google.com/maps/place/Galer%C3%ADa+Ganesha/@-16.4956572,-68.1360664,1088m/data=!3m2!1e3!4b1!4m6!3m5!1s0x915f210015b255e7:0xa71f67aedd93a16c!8m2!3d-16.4956572!4d-68.1360664!16s%2Fg%2F11p2z93pv_",
};

export const CATEGORIAS = [
  { slug: "auriculares-inalambricos", nombre: "Auriculares inalámbricos" },
  { slug: "audifonos-diadema", nombre: "Audífonos de diadema" },
  { slug: "auriculares-cable", nombre: "Auriculares con cable" },
  { slug: "parlantes-audio", nombre: "Parlantes y audio" },
  { slug: "cargadores", nombre: "Cargadores" },
  { slug: "cables-adaptadores", nombre: "Cables y adaptadores" },
  { slug: "power-banks", nombre: "Power banks" },
  { slug: "smartwatch", nombre: "Smartwatch" },
  { slug: "redes-camaras", nombre: "Redes y cámaras" },
  { slug: "accesorios-celular-auto", nombre: "Accesorios celular y auto" },
  { slug: "varios", nombre: "Varios" },
  { slug: "exterior-solar", nombre: "Exterior y solar" },
  { slug: "iluminacion-interior", nombre: "Iluminación interior" },
  { slug: "hogar-cocina-belleza", nombre: "Hogar, cocina y belleza" },
  { slug: "tecnologia-movilidad", nombre: "Tecnología y movilidad" },
  { slug: "herramientas-jardin", nombre: "Herramientas y jardín" },
] as const;

export type CategoriaAccesorio = (typeof CATEGORIAS)[number]["slug"];

/** Fotos del collage del banner (en uso: muestran el producto en contexto). */
export const FOTOS_BANNER = [
  "30-jbl-tune-720bt-en-uso.jpg",
  "01-tomate-t-2487bt-profesional.jpg",
  "43-tomate-td-2078t-100w-en-uso.jpg",
  "71-tomate-t-ta0006-profesional.jpg",
  "69-xiaomi-40000-en-uso.jpg",
  "03-tomate-t-0826-gamer-profesional.jpg",
  "78-camara-tomate-8k-sc-2094w-en-uso.jpg",
  "48-samsung-45w-pd-profesional.jpg",
].map((a) => `/accesorios/${a}`);

export function nombreCategoria(slug: string): string {
  return CATEGORIAS.find((c) => c.slug === slug)?.nombre ?? slug;
}

export function esCategoriaValida(slug: string): slug is CategoriaAccesorio {
  return CATEGORIAS.some((c) => c.slug === slug);
}

/** Estados de un pedido de la tienda (pago completo, sin reservas). */
export const ESTADOS_PEDIDO_ACCESORIO = [
  "Pendiente de pago",
  "Pagado",
  "Entregado",
  "Cancelado",
] as const;
export type EstadoPedidoAccesorio = (typeof ESTADOS_PEDIDO_ACCESORIO)[number];

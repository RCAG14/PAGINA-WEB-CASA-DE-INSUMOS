/**
 * Catálogo de "Ventas por menor de accesorios" (/accesorios).
 *
 * ✏️ CÓMO EDITAR
 * - Precio: cambia el número de `precio` (en Bs, sin decimales si no hacen falta).
 * - Nombre: cambia el texto de `nombre` (es lo que se escribe en el mensaje de WhatsApp).
 * - Ocultar un producto: bórralo de la lista o ponle `agotado: true`.
 * - Fotos: `foto` es el inicio del nombre del archivo en public/accesorios/.
 *   Se usan `<foto>-profesional.jpg` (principal) y `<foto>-en-uso.jpg` (segunda).
 *   Si un producto tiene otras fotos, usa `fotos: ["archivo.jpg", ...]`.
 *
 * Fuente: "CATALOGO VENTA POR MAYOR CASA DE INSUMOS (precios nuevos).docx",
 * diciembre 2026. Por ahora el precio por menor es el mismo que por mayor.
 */

export const WHATSAPP_ACCESORIOS = "59169740628";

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
] as const;

export type CategoriaAccesorio = (typeof CATEGORIAS)[number]["slug"];

export type Accesorio = {
  /** Número del catálogo (01–91). */
  id: number;
  nombre: string;
  /** Precio de venta en Bs. */
  precio: number;
  categoria: CategoriaAccesorio;
  /** Prefijo de las fotos en public/accesorios/ (ver arriba). */
  foto?: string;
  /** Fotos explícitas (reemplaza a `foto`). */
  fotos?: string[];
  agotado?: boolean;
};

export const ACCESORIOS: Accesorio[] = [
  // — Auriculares inalámbricos —
  { id: 1, nombre: "Auriculares inalámbricos Tomate T-2487BT con estuche power bank 4000 mAh", precio: 120, categoria: "auriculares-inalambricos", foto: "01-tomate-t-2487bt" },
  { id: 2, nombre: "Auriculares inalámbricos Tomate T-0384 (Hi-Res, táctil)", precio: 100, categoria: "auriculares-inalambricos", foto: "02-tomate-t-0384" },
  { id: 3, nombre: "Auriculares gamer inalámbricos Tomate T-0826 con luz LED", precio: 130, categoria: "auriculares-inalambricos", foto: "03-tomate-t-0826-gamer" },
  { id: 4, nombre: "Auriculares inalámbricos Tomate T-2463BT (modelo 1)", precio: 75, categoria: "auriculares-inalambricos", foto: "04-tomate-t-2468bt" },
  { id: 5, nombre: "Auriculares inalámbricos Tomate T-2464BT (modelo 2)", precio: 75, categoria: "auriculares-inalambricos", foto: "05-tomate-t-2464bt" },
  { id: 6, nombre: "Auriculares inalámbricos Tomate T-2463BT (modelo 3)", precio: 75, categoria: "auriculares-inalambricos", foto: "06-tomate-t-2469bt" },
  { id: 7, nombre: "Auricular inalámbrico de cuello Tomate T-2321BT", precio: 80, categoria: "auriculares-inalambricos", foto: "07-tomate-t-2321bt" },
  { id: 8, nombre: "Auriculares FE ANC/ENC con estuche con pantalla táctil (negro)", precio: 120, categoria: "auriculares-inalambricos", foto: "08-fe-anc-enc-negro" },
  { id: 9, nombre: "Auriculares FE ANC/ENC con estuche con pantalla táctil (blanco)", precio: 120, categoria: "auriculares-inalambricos", foto: "09-fe-anc-enc-blanco" },
  { id: 10, nombre: "Auriculares inalámbricos Buds Pro 5 ANC/ENC", precio: 75, categoria: "auriculares-inalambricos", foto: "10-buds-pro-5" },
  { id: 11, nombre: "Auriculares Bluetooth Buds 5 Pro", precio: 90, categoria: "auriculares-inalambricos", foto: "11-buds-5-pro-bt" },
  { id: 12, nombre: "Auriculares TWS CYXG X73 estilo cámara con pantalla", precio: 55, categoria: "auriculares-inalambricos", foto: "12-cyxg-x73" },
  { id: 13, nombre: "Auriculares CYXG Q87 Wireless 5.4 con pantalla", precio: 60, categoria: "auriculares-inalambricos", foto: "13-cyxg-q87" },
  { id: 14, nombre: "Auriculares CYXG Q86 Wireless 5.4 estilo cámara", precio: 50, categoria: "auriculares-inalambricos", foto: "14-cyxg-q86" },
  { id: 15, nombre: "Auriculares Hi-Fi Open-Ear YXG-35 con gancho", precio: 85, categoria: "auriculares-inalambricos", foto: "15-yxg-35" },
  { id: 16, nombre: "Auriculares Stereo Earphone Wireless 6.0 (clip)", precio: 85, categoria: "auriculares-inalambricos", foto: "16-stereo-earphone-w6-0" },
  { id: 17, nombre: "Auriculares gamer M90 Pro V6.3 con pantalla", precio: 60, categoria: "auriculares-inalambricos", foto: "17-m90-pro" },
  { id: 18, nombre: "Auriculares Stereo Earphone B47 2 en 1", precio: 100, categoria: "auriculares-inalambricos", foto: "18-b47-2-en-1" },
  { id: 19, nombre: "Auriculares Buds Pro 4 con cambiador de voz", precio: 75, categoria: "auriculares-inalambricos", foto: "19-buds-pro-4" },
  { id: 20, nombre: "Auriculares True Wireless CD025 con gancho", precio: 80, categoria: "auriculares-inalambricos", foto: "20-cd025" },
  { id: 21, nombre: "Auriculares M88 Plus Power V5.3 ENC", precio: 60, categoria: "auriculares-inalambricos", foto: "21-m88-plus" },
  { id: 22, nombre: "Auriculares M10 V5.3 con indicador digital", precio: 40, categoria: "auriculares-inalambricos", foto: "22-m10" },
  { id: 23, nombre: "Auriculares Ultrapods Max", precio: 35, categoria: "auriculares-inalambricos", foto: "23-ultrapods-max" },
  { id: 24, nombre: "Auriculares Ultrapods Pro", precio: 35, categoria: "auriculares-inalambricos", foto: "24-ultrapods-pro" },
  { id: 25, nombre: "Set 3 en 1 Sweet Breeze TWS-K173 (auriculares + ventilador)", precio: 100, categoria: "auriculares-inalambricos", foto: "25-sweet-breeze-3-en-1" },
  { id: 26, nombre: "Set tecnológico 4 en 1 personaje (auriculares + funda)", precio: 100, categoria: "auriculares-inalambricos", fotos: ["26-set-4-en-1-personaje.jpg"] },
  { id: 27, nombre: "Auriculares TWS-K144 con almohadilla personaje", precio: 100, categoria: "auriculares-inalambricos", fotos: ["27-tws-k144-personaje.jpg"] },
  { id: 28, nombre: "Auriculares E&F ExtraBass BassPods Free Lite 5.4", precio: 160, categoria: "auriculares-inalambricos", foto: "28-basspods-free-lite" },

  // — Audífonos de diadema —
  { id: 29, nombre: "Audífono de diadema ANC con vincha metálica y estuche", precio: 180, categoria: "audifonos-diadema", foto: "29-diadema-anc-metal" },
  { id: 30, nombre: "Audífono de diadema JBL Tune 720BT", precio: 120, categoria: "audifonos-diadema", foto: "30-jbl-tune-720bt" },
  { id: 31, nombre: "Audífono de diadema Tomate ANC con cancelación y vincha metálica", precio: 180, categoria: "audifonos-diadema", foto: "31-tomate-anc" },
  { id: 32, nombre: "Audífono de diadema E&F ExtraBass ANC 'Potencia que impulsa'", precio: 210, categoria: "audifonos-diadema", foto: "32-e-f-extrabass-anc" },
  { id: 33, nombre: "Audífono de diadema Sound A15 Pro Pure Bass", precio: 170, categoria: "audifonos-diadema", foto: "33-sound-a15-pro" },

  // — Auriculares con cable —
  { id: 34, nombre: "Audífono con cable desmontable E&F Ultra Bass Onyx Max-21 Pro", precio: 110, categoria: "auriculares-cable", foto: "34-e-f-onyx-max-21-pro" },
  { id: 35, nombre: "Auriculares Samsung Type-C", precio: 20, categoria: "auriculares-cable", foto: "35-samsung-type-c" },
  { id: 36, nombre: "Auriculares tipo Samsung Galaxy S6 (3.5 mm)", precio: 10, categoria: "auriculares-cable", foto: "36-samsung-galaxy-s6" },
  { id: 37, nombre: "Auriculares PSS H5724 Type-C", precio: 30, categoria: "auriculares-cable", foto: "37-pss-type-c" },
  { id: 38, nombre: "Auriculares PSS con cable 3.5 mm", precio: 30, categoria: "auriculares-cable", foto: "38-pss-3-5-mm" },
  { id: 39, nombre: "Auriculares Lelong LE-0238C metal pesado", precio: 20, categoria: "auriculares-cable", foto: "39-lelong-le-0238c" },
  { id: 40, nombre: "Auriculares Lelong LE-0233C estéreo", precio: 20, categoria: "auriculares-cable", foto: "40-lelong-le-0233c" },
  { id: 41, nombre: "Auriculares con cable Super Bass XO", precio: 10, categoria: "auriculares-cable", foto: "41-super-bass-xo" },
  { id: 42, nombre: "Auriculares con cable en bolsita (colores surtidos)", precio: 10, categoria: "auriculares-cable", foto: "42-auricular-bolsita" },

  // — Parlantes y audio —
  { id: 43, nombre: "Parlante bluetooth Tomate TD-2078T 100W impermeable", precio: 550, categoria: "parlantes-audio", foto: "43-tomate-td-2078t-100w" },
  { id: 44, nombre: "Parlante bluetooth Tomate TD-6088T karaoke con micrófono", precio: 550, categoria: "parlantes-audio", foto: "44-tomate-td-6088t" },
  { id: 45, nombre: "Micrófono inalámbrico doble Lelong LE-1010W", precio: 140, categoria: "parlantes-audio", foto: "45-lelong-le-1010w" },
  { id: 46, nombre: "Micrófono inalámbrico Lelong LE-1009W", precio: 80, categoria: "parlantes-audio", foto: "46-lelong-le-1009w" },

  // — Cargadores —
  { id: 48, nombre: "Cargador Samsung 45W PD con cable C-C", precio: 40, categoria: "cargadores", foto: "48-samsung-45w-pd" },
  { id: 49, nombre: "Cargador Samsung 25W PD con cable C-C", precio: 30, categoria: "cargadores", foto: "49-samsung-25w-pd" },
  { id: 50, nombre: "Cargador Samsung 200W PD Power Adapter Trio", precio: 120, categoria: "cargadores", foto: "50-samsung-200w-trio" },
  { id: 51, nombre: "Cargador Tecno Pova 7 120W", precio: 80, categoria: "cargadores", foto: "51-tecno-pova-7-120w" },
  { id: 52, nombre: "Kit cargador Samsung 45W con cable Tipo C", precio: 20, categoria: "cargadores", foto: "52-samsung-45w-kit-tc" },
  { id: 53, nombre: "Kit cargador Samsung USB 45W con cable V8", precio: 20, categoria: "cargadores", foto: "53-samsung-45w-kit-v8" },
  { id: 54, nombre: "Cargador Lelong turbo 4.8A dos entradas Tipo C", precio: 30, categoria: "cargadores", foto: "54-lelong-le-104c" },

  // — Cables y adaptadores —
  { id: 47, nombre: "Cable de audio auxiliar 3.5 mm", precio: 20, categoria: "cables-adaptadores", foto: "47-cable-audio-3-5" },
  { id: 55, nombre: "Cable Imelex V8 (micro USB)", precio: 10, categoria: "cables-adaptadores", foto: "55-imelex-v8" },
  { id: 56, nombre: "Cable Imelex Tipo C 7A carga rápida", precio: 20, categoria: "cables-adaptadores", foto: "56-imelex-tc-7a" },
  { id: 57, nombre: "Cable Imelex Tipo C carga rápida", precio: 20, categoria: "cables-adaptadores", foto: "57-imelex-tc-super-fast" },
  { id: 58, nombre: "Cable Tipo C 5A carga rápida", precio: 20, categoria: "cables-adaptadores", foto: "58-cable-tc-5a" },
  { id: 59, nombre: "Cable Imelex U20T 6A silicona Tipo C carga rápida", precio: 20, categoria: "cables-adaptadores", foto: "59-imelex-u20t-6a" },
  { id: 60, nombre: "Cable Imelex U19V Micro 6A carga rápida", precio: 15, categoria: "cables-adaptadores", foto: "60-imelex-u19v-6a" },
  { id: 61, nombre: "Adaptador OTG E&F USB a Tipo C OTG-10C", precio: 20, categoria: "cables-adaptadores", foto: "61-otg-e-f-type-c" },
  { id: 62, nombre: "Splitter HDMI 1x4 Knup", precio: 60, categoria: "cables-adaptadores", foto: "62-splitter-hdmi-1x4" },

  // — Power banks —
  { id: 63, nombre: "Power bank Demgel 25000 mAh carga rápida (negro)", precio: 100, categoria: "power-banks", foto: "63-demgel-25000-negro" },
  { id: 64, nombre: "Power bank Demgel 25000 mAh carga rápida (blanco)", precio: 90, categoria: "power-banks", foto: "64-demgel-25000-blanco" },
  { id: 65, nombre: "Power bank Demgel D-E2021 10000 mAh", precio: 70, categoria: "power-banks", foto: "65-demgel-d-e2021-10000" },
  { id: 66, nombre: "Power bank Demgel D-E2701 10000 mAh PD 25W con cables", precio: 130, categoria: "power-banks", foto: "66-demgel-d-e2701-10000-pd" },
  { id: 67, nombre: "Power bank Demgel 25000 mAh PD 25W con cables", precio: 160, categoria: "power-banks", foto: "67-demgel-25000-pd" },
  { id: 68, nombre: "Batería inalámbrica Samsung Wireless Battery Pack 10000 mAh", precio: 200, categoria: "power-banks", foto: "68-samsung-wireless-battery" },
  { id: 69, nombre: "Power bank Xiaomi Redmi 40000 mAh 18W", precio: 150, categoria: "power-banks", foto: "69-xiaomi-40000" },

  // — Smartwatch —
  { id: 70, nombre: "Smartwatch Tomate TH-C010 (set de 2 relojes)", precio: 410, categoria: "smartwatch", foto: "70-tomate-th-c010" },
  { id: 71, nombre: "Smartwatch Tomate T-TA0006 Android", precio: 600, categoria: "smartwatch", foto: "71-tomate-t-ta0006" },
  { id: 72, nombre: "Smartwatch Tomate TH-101", precio: 160, categoria: "smartwatch", foto: "72-tomate-th-101" },
  { id: 73, nombre: "Smartwatch Tomate TH-102 Ultra", precio: 160, categoria: "smartwatch", foto: "73-tomate-th-102" },
  { id: 74, nombre: "Set smartwatch IT-Blug + auriculares + correas en caja regalo", precio: 170, categoria: "smartwatch", foto: "74-it-blug-set-reloj" },

  // — Redes y cámaras —
  { id: 75, nombre: "Repetidor WiFi Knup 1200 Mbps 4 antenas", precio: 110, categoria: "redes-camaras", foto: "75-repetidor-knup-4-antenas" },
  { id: 76, nombre: "Router WiFi Knup KP-RW407/AX", precio: 250, categoria: "redes-camaras", foto: "76-router-kp-rw407-ax" },
  { id: 77, nombre: "Repetidor WiFi Knup KP-3011 1200 Mbps", precio: 110, categoria: "redes-camaras", foto: "77-repetidor-kp-3011" },
  { id: 78, nombre: "Cámara IP Tomate SC-2094W 8K doble lente", precio: 370, categoria: "redes-camaras", foto: "78-camara-tomate-8k-sc-2094w" },
  { id: 79, nombre: "Cámara inteligente WiFi Tomate SC-Y2058W", precio: 200, categoria: "redes-camaras", foto: "79-camara-tomate-sc-y2058w" },
  { id: 80, nombre: "Cámara inteligente WiFi Tomate SC-Y3000W", precio: 130, categoria: "redes-camaras", foto: "80-camara-tomate-sc-y3000w" },
  { id: 81, nombre: "Cámara WiFi tipo foco Tomate", precio: 150, categoria: "redes-camaras", foto: "81-camara-foco-tomate" },

  // — Accesorios celular y auto —
  { id: 82, nombre: "Soporte de celular para auto Tomate TPH-803 (ventosa 360°)", precio: 50, categoria: "accesorios-celular-auto", foto: "82-soporte-tomate-tph-803" },
  { id: 83, nombre: "Soporte de celular para auto Tomate TPH-804", precio: 40, categoria: "accesorios-celular-auto", foto: "83-soporte-tomate-tph-804" },
  { id: 84, nombre: "Soporte de celular para auto Tomate TPH-823 (360°)", precio: 50, categoria: "accesorios-celular-auto", foto: "84-soporte-tomate-tph-823" },
  { id: 85, nombre: "Soporte de celular para rejilla de auto Tomate TPH-810", precio: 40, categoria: "accesorios-celular-auto", foto: "85-soporte-tomate-tph-810" },
  { id: 86, nombre: "Trípode para smartphone y cámara Oberon OR-3110 (1,06 m)", precio: 60, categoria: "accesorios-celular-auto", foto: "86-tripode-oberon-or-3110" },

  // — Varios —
  { id: 87, nombre: "Mouse óptico Knup", precio: 40, categoria: "varios", foto: "87-mouse-knup" },
  { id: 88, nombre: "Consola mini game retro 620 juegos", precio: 70, categoria: "varios", foto: "88-mini-game-620" },
  { id: 89, nombre: "Tira LED RGB Lelong YW-LD0192 5 m con control remoto", precio: 70, categoria: "varios", foto: "89-tira-led-lelong-5-m" },
  { id: 90, nombre: "Báscula de cocina electrónica Lelong", precio: 50, categoria: "varios", foto: "90-bascula-lelong" },
  { id: 91, nombre: "Afeitadora / recortador nasal Xiaomi", precio: 200, categoria: "varios", foto: "91-afeitadora-nasal-xiaomi" },
];

/** Fotos de un producto como rutas públicas: profesional primero, en uso después. */
export function fotosDe(p: Accesorio): string[] {
  const archivos = p.fotos ?? (p.foto ? [`${p.foto}-profesional.jpg`, `${p.foto}-en-uso.jpg`] : []);
  return archivos.map((a) => `/accesorios/${a}`);
}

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

export const PRECIO_MINIMO_ACCESORIOS = Math.min(
  ...ACCESORIOS.filter((p) => !p.agotado).map((p) => p.precio)
);

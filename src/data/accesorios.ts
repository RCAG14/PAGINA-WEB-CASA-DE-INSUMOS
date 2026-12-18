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
 * Productos 92–165: "Catalogo_Casa_de_Insumos.pdf" (REF. 01–74), diciembre 2026.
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
  { slug: "exterior-solar", nombre: "Exterior y solar" },
  { slug: "iluminacion-interior", nombre: "Iluminación interior" },
  { slug: "hogar-cocina-belleza", nombre: "Hogar, cocina y belleza" },
  { slug: "tecnologia-movilidad", nombre: "Tecnología y movilidad" },
  { slug: "herramientas-jardin", nombre: "Herramientas y jardín" },
] as const;

export type CategoriaAccesorio = (typeof CATEGORIAS)[number]["slug"];

export type Accesorio = {
  /** Número del catálogo (01–91 del Word; 92–165 = REF. 01–74 del PDF). */
  id: number;
  nombre: string;
  /** Precio de venta en Bs. */
  precio: number;
  categoria: CategoriaAccesorio;
  /** Prefijo de las fotos en public/accesorios/ (ver arriba). */
  foto?: string;
  /** Fotos explícitas (reemplaza a `foto`). */
  fotos?: string[];
  /** Marca (opcional). */
  marca?: string;
  /** Solo si NO es nuevo, p. ej. "Usado, como nuevo". Se muestra como etiqueta. */
  estado?: string;
  /** Texto corto bajo el nombre (opcional). */
  descripcion?: string;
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

  // — Exterior y solar —
  { id: 92, nombre: "Guirnalda solar para sombrilla", precio: 130, categoria: "exterior-solar", foto: "92-guirnalda-solar-para-sombrilla", marca: "Belavi", descripcion: "Bombillas decorativas separadas; luz blanca cálida y alimentación solar para exterior." },
  { id: 93, nombre: "Anillo solar para sombrilla", precio: 150, categoria: "exterior-solar", foto: "93-anillo-solar-para-sombrilla", marca: "Belavi", descripcion: "Abrazadera central con 8 bombillas decorativas; luz cálida, panel solar e IP44." },
  { id: 94, nombre: "Globo aerostático solar LED", precio: 140, categoria: "exterior-solar", foto: "94-globo-aerostatico-solar-led", marca: "Belavi", descripcion: "Efecto de llama, sensor crepuscular y gancho integrado; IP44; altura aprox. 46 cm." },
  { id: 95, nombre: "Estaca solar oscilante de 8 luces", precio: 75, categoria: "exterior-solar", foto: "95-estaca-solar-oscilante-de-8-luces", marca: "Belavi", descripcion: "Ocho ramas flexibles, luz blanca cálida y panel solar con modos encendido, apagado e intermitente." },
  { id: 96, nombre: "Estaca solar de flores, 6 LED", precio: 70, categoria: "exterior-solar", foto: "96-estaca-solar-de-flores-6-led", marca: "Belavi", descripcion: "Flores con seis luces LED sobre ramas oscilantes; alimentación solar y estaca para jardín." },
  { id: 97, nombre: "Estaca solar de mariposas, 6 LED", precio: 75, categoria: "exterior-solar", foto: "97-estaca-solar-de-mariposas-6-led", marca: "Belavi", descripcion: "Seis ramas flexibles con mariposas decorativas; alimentación solar y luz cálida." },
  { id: 98, nombre: "Estaca solar con efecto fuegos artificiales", precio: 80, categoria: "exterior-solar", foto: "98-estaca-solar-con-efecto-fuegos-artificiales", marca: "Belavi", descripcion: "Figura radial con luces de colores, panel solar y estaca para suelo o jardinera." },
  { id: 99, nombre: "Búho solar LED de metal", precio: 105, categoria: "exterior-solar", foto: "99-buho-solar-led-de-metal", marca: "Belavi", descripcion: "Figura plana de metal con mosaico iluminado en luz cálida. Encendido al oscurecer e IP44." },
  { id: 100, nombre: "Flamenco solar LED de metal", precio: 120, categoria: "exterior-solar", foto: "100-flamenco-solar-led-de-metal", marca: "Belavi", descripcion: "Figura plana de metal sobre una pata, con mosaico iluminado, batería integrada y encendido al oscurecer. Aprox. 22 × 50 cm." },
  { id: 101, nombre: "Flamenco solar para clavar en jardín", precio: 85, categoria: "exterior-solar", foto: "101-flamenco-solar-para-clavar-en-jardin", marca: "Belavi", descripcion: "Estaca con silueta de flamenco rosa, iluminación decorativa y panel solar independiente." },
  { id: 102, nombre: "Farol solar ovalado de metal", precio: 125, categoria: "exterior-solar", foto: "102-farol-solar-ovalado-de-metal", marca: "Belavi", descripcion: "Varillas metálicas en tono natural sobre tres patas cortas. Luz cálida o RGB, sensor crepuscular e IP44." },
  { id: 103, nombre: "Farol solar de perfil ovoide", precio: 110, categoria: "exterior-solar", foto: "103-farol-solar-de-perfil-ovoide", marca: "Belavi", descripcion: "Farol compacto de acabado natural, con sensor crepuscular e IP44. Aprox. 16 cm de diámetro y 24 cm de alto sin asa." },
  { id: 104, nombre: "Farol solar en espiral", precio: 90, categoria: "exterior-solar", foto: "104-farol-solar-en-espiral", marca: "Belavi", descripcion: "Cilindro de alambre negro con 47 LED en blanco cálido." },
  { id: 105, nombre: "Guirnalda solar de fiesta con globos", precio: 95, categoria: "exterior-solar", foto: "105-guirnalda-solar-de-fiesta-con-globos", marca: "Belavi", descripcion: "Globos luminosos, luz blanca cálida, panel solar y sensor crepuscular." },
  { id: 106, nombre: "Set solar LED de lirios con estaca", precio: 100, categoria: "exterior-solar", foto: "106-set-solar-led-de-lirios-con", marca: "Belavi", descripcion: "Tres luces decorativas en blanco cálido, sensor de anochecer e IP44; altura aprox. 25 cm." },
  { id: 107, nombre: "Lirios LED decorativos, set de 2", precio: 150, categoria: "exterior-solar", foto: "107-lirios-led-decorativos-set-de-2", marca: "Belavi", descripcion: "Dos figuras de lirio con luz cálida y alimentación por pilas. Para interior y exterior." },
  { id: 108, nombre: "Apliques solares LED, pack de 2", precio: 130, categoria: "exterior-solar", foto: "108-apliques-solares-led-pack-de-2", marca: "Casalux", descripcion: "Luz cálida de 3000 K o RGB; batería Li-ion; hasta 8 h con carga completa; 95 × 65 × 88 mm." },
  { id: 109, nombre: "Luces solares de suelo, set de 3", precio: 150, categoria: "exterior-solar", foto: "109-luces-solares-de-suelo-set-de", marca: "Casalux", descripcion: "Tres luminarias de suelo con estaca y luz hacia arriba. Panel solar integrado y oculto a la vista." },
  { id: 110, nombre: "Lámpara solar 4 en 1, grafito", precio: 120, categoria: "exterior-solar", foto: "110-lampara-solar-4-en-1-grafito", marca: "Casalux", descripcion: "Pantalla perforada color grafito, pie con base circular, altura variable y sensor crepuscular. 3000 K e IP44." },
  { id: 111, nombre: "Lámpara solar 4 en 1, verde menta", precio: 120, categoria: "exterior-solar", foto: "111-lampara-solar-4-en-1-verde", marca: "Casalux", descripcion: "Pantalla perforada verde menta, pie con base circular, altura variable y sensor crepuscular. 3000 K e IP44." },
  { id: 112, nombre: "Apliques solares curvos con sensor, pack de 2", precio: 175, categoria: "exterior-solar", foto: "112-apliques-solares-curvos-con-sensor-pack", marca: "Casalux", descripcion: "Montaje en pared, acabado metálico y sensor frontal; luz LED solar para exterior." },
  { id: 113, nombre: "Aplique exterior doble con sensor", precio: 170, categoria: "exterior-solar", foto: "113-aplique-exterior-doble-con-sensor", marca: "Casalux", descripcion: "Cuerpo negro cilíndrico con luz hacia arriba y abajo; sensor de movimiento." },
  { id: 114, nombre: "Reflector LED doble a batería", precio: 160, categoria: "exterior-solar", foto: "114-reflector-led-doble-a-bateria", marca: "Casalux", descripcion: "Dos cabezales, detector de movimiento y sensor crepuscular." },
  { id: 115, nombre: "Guirnalda solar de exterior, 20 m", precio: 300, categoria: "exterior-solar", foto: "115-guirnalda-solar-de-exterior-20-m", marca: "ON4SUN", descripcion: "Guirnalda de 20 m para exterior. Casquillo E12, 2700 K, IP44, 0,2 W y 30 lm por bombilla." },
  { id: 116, nombre: "Columna de enchufes para jardín", precio: 150, categoria: "exterior-solar", foto: "116-columna-de-enchufes-para-jardin", marca: "Workzone", descripcion: "Columna de jardín de tres tomas con estaca y cable. IP44." },

  // — Iluminación interior —
  { id: 117, nombre: "Barra LED para espejo Lymann", precio: 180, categoria: "iluminacion-interior", foto: "117-barra-led-para-espejo-lymann", marca: "Dilumen", descripcion: "Barra para colocar sobre el espejo: 56 cm, 14 W, 1200 lm, 6000 K y 220–240 V. Espejo no incluido." },
  { id: 118, nombre: "Plafón LED redondo, 14 W", precio: 100, categoria: "iluminacion-interior", foto: "118-plafon-led-redondo-14-w", marca: "Casalux", descripcion: "14 W, 1460 lm y 4000 K; Ø aprox. 27,5 cm; 220–240 V." },
  { id: 119, nombre: "Plafón LED redondo, 22 W", precio: 140, categoria: "iluminacion-interior", foto: "119-plafon-led-redondo-22-w", marca: "Casalux", descripcion: "22 W, 2700 lm y 3000 K; 220–240 V." },
  { id: 120, nombre: "Plafón LED regulable, 40 W", precio: 290, categoria: "iluminacion-interior", foto: "120-plafon-led-regulable-40-w", marca: "Casalux", descripcion: "5000 lm; 2700–6500 K; Ø 46 cm; 220–240 V. Regulable con control remoto." },
  { id: 121, nombre: "Plafón LED con aro gris oscuro", precio: 240, categoria: "iluminacion-interior", foto: "121-plafon-led-con-aro-gris-oscuro", marca: "Casalux", descripcion: "Formato redondo con control remoto y tonos de luz seleccionables." },
  { id: 122, nombre: "Plafón LED con aro plateado", precio: 250, categoria: "iluminacion-interior", foto: "122-plafon-led-con-aro-plateado", marca: "Casalux", descripcion: "Tres tonos de luz (2700, 4000 y 6500 K), acabado plata y control remoto." },
  { id: 123, nombre: "Luminaria de techo tipo aro negro", precio: 250, categoria: "iluminacion-interior", foto: "123-luminaria-de-techo-tipo-aro-negro", marca: "Casalux", descripcion: "Aro LED de montaje directo a techo con base central." },
  { id: 124, nombre: "Panel LED cuadrado grande", precio: 290, categoria: "iluminacion-interior", foto: "124-panel-led-cuadrado-grande", marca: "Casalux", descripcion: "Panel plano con control remoto, temporizador y tonos seleccionables (2700–6500 K)." },
  { id: 125, nombre: "Aplique LED de pared cuadrado", precio: 110, categoria: "iluminacion-interior", foto: "125-aplique-led-de-pared-cuadrado", marca: "Casalux", descripcion: "Difusor claro y diseño compacto para iluminación ambiental de interior." },
  { id: 126, nombre: "Aplique LED blanco con sensor táctil", precio: 120, categoria: "iluminacion-interior", foto: "126-aplique-led-blanco-con-sensor-tactil", marca: "Casalux", descripcion: "Luz cálida regulable, difusor blanco y control táctil. Uso interior." },
  { id: 127, nombre: "Foco doble orientable para techo", precio: 160, categoria: "iluminacion-interior", foto: "127-foco-doble-orientable-para-techo", marca: "Casalux", descripcion: "Dos focos orientables con pantallas de tela beige claro y base de techo delgada." },
  { id: 128, nombre: "Lámpara de mesa facetada multicolor", precio: 100, categoria: "iluminacion-interior", foto: "128-lampara-de-mesa-facetada-multicolor", marca: "Casalux", descripcion: "Difusor facetado y ocho colores seleccionables." },
  { id: 129, nombre: "Lámpara de mesa RGB con mando", precio: 140, categoria: "iluminacion-interior", foto: "129-lampara-de-mesa-rgb-con-mando", marca: "Casalux", descripcion: "Difusor blanco de perfil ovoide. Luz cálida y RGB, batería recargable y control remoto." },
  { id: 130, nombre: "Lámpara de mesa recargable con cúpula", precio: 140, categoria: "iluminacion-interior", foto: "130-lampara-de-mesa-recargable-con-cupula", marca: "Casalux", descripcion: "Pantalla gris de perfil bajo, pie blanco y control táctil." },
  { id: 131, nombre: "Lámpara recargable tipo hongo, negra", precio: 140, categoria: "iluminacion-interior", foto: "131-lampara-recargable-tipo-hongo-negra", marca: "Casalux", descripcion: "Pantalla negra acampanada, luz blanca cálida o fría y control táctil. Altura aprox. 15 a 18 cm." },
  { id: 132, nombre: "Lámpara recargable tipo hongo, topo y negro", precio: 140, categoria: "iluminacion-interior", foto: "132-lampara-recargable-tipo-hongo-topo-y", marca: "Casalux", descripcion: "Cúpula negra y pie color topo, aprox. 16,5 cm de alto. 8 LED, blanco cálido o frío, USB-C, 1200 mAh e IP44." },
  { id: 133, nombre: "Lámpara decorativa tipo luna", precio: 110, categoria: "iluminacion-interior", foto: "133-lampara-decorativa-tipo-luna", marca: "Home Creation", descripcion: "Globo texturizado con base de mesa, cambio de color y temporizador." },
  { id: 134, nombre: "Juego de velas LED electrónicas", precio: 65, categoria: "iluminacion-interior", foto: "134-juego-de-velas-led-electronicas", marca: "Nestling", descripcion: "Imitación de llama con parpadeo." },

  // — Hogar, cocina y belleza —
  { id: 135, nombre: "Mini freidora de aire digital", precio: 350, categoria: "hogar-cocina-belleza", foto: "135-mini-freidora-de-aire-digital", marca: "Ambiano", descripcion: "Canasta extraíble, pantalla táctil y temperatura de hasta 200 °C. Acabado verde claro." },
  { id: 136, nombre: "Juego eléctrico de fondue individual", precio: 240, categoria: "hogar-cocina-belleza", foto: "136-juego-electrico-de-fondue-individual", marca: "Ambiano", estado: "Usado, buen estado", descripcion: "Base común con recipientes individuales y tenedores de colores; para compartir en mesa." },
  { id: 137, nombre: "Máquina de algodón de azúcar", precio: 240, categoria: "hogar-cocina-belleza", foto: "137-maquina-de-algodon-de-azucar", marca: "Gadgy", descripcion: "Estilo retro rojo y blanco con recipiente circular." },
  { id: 138, nombre: "Aspiradora UV para colchones", precio: 430, categoria: "hogar-cocina-belleza", foto: "138-aspiradora-uv-para-colchones", marca: "Ambiano", descripcion: "Aspiradora de 300 W con luz UV para camas, colchones y tapizados. Depósito translúcido." },
  { id: 139, nombre: "Aspiradora ciclónica de mano y vertical", precio: 650, categoria: "hogar-cocina-belleza", foto: "139-aspiradora-ciclonica-de-mano-y-vertical", marca: "Ambiano", estado: "Usado, como nuevo", descripcion: "2 en 1, batería de 22,2 V, 140 W, depósito de 0,55 L y filtro HEPA." },
  { id: 140, nombre: "Aspiradora inalámbrica 2 en 1, blanca", precio: 650, categoria: "hogar-cocina-belleza", foto: "140-aspiradora-inalambrica-2-en-1-blanca", marca: "Ambiano", estado: "Usado, como nuevo", descripcion: "Formato vertical con unidad de mano." },
  { id: 141, nombre: "Calefactor de aire portátil blanco", precio: 300, categoria: "hogar-cocina-belleza", foto: "141-calefactor-de-aire-portatil-blanco", marca: "Brandson", descripcion: "1500 W, panel digital, dos niveles de calor, función ventilador, termostato y protección contra sobrecalentamiento." },
  { id: 142, nombre: "Cepillo alisador eléctrico", precio: 200, categoria: "hogar-cocina-belleza", foto: "142-cepillo-alisador-electrico", marca: "Ambiano", descripcion: "Cabezal tipo cepillo con cable de alimentación." },
  { id: 143, nombre: "Secador MyStylist, 1900 W", precio: 250, categoria: "hogar-cocina-belleza", foto: "143-secador-mystylist-1900-w", marca: "Remington", descripcion: "Diseño compacto, dos ajustes de calor y velocidad y boquilla concentradora." },
  { id: 144, nombre: "Secador Pro-Air D5210, 2200 W", precio: 300, categoria: "hogar-cocina-belleza", foto: "144-secador-pro-air-d5210-2200-w", marca: "Remington", descripcion: "Hasta 80 km/h, rejilla cerámica iónica, tres niveles de temperatura y dos velocidades." },
  { id: 145, nombre: "Comedero automático para gato", precio: 199, categoria: "hogar-cocina-belleza", foto: "145-comedero-automatico-para-gato", marca: "Pooeken", descripcion: "Raciones programables, grabación de voz, piezas desmontables y alimentación por USB o pilas." },
  { id: 146, nombre: "Reloj de pared infantil", precio: 90, categoria: "hogar-cocina-belleza", foto: "146-reloj-de-pared-infantil", marca: "Bauhn", descripcion: "Reloj analógico con marco verde menta, números grandes y carátula con un perrito." },
  { id: 147, nombre: "Reloj de pared minimalista", precio: 75, categoria: "hogar-cocina-belleza", foto: "147-reloj-de-pared-minimalista", descripcion: "Formato circular con marcas lineales." },
  { id: 148, nombre: "Taburete plegable Atlanta", precio: 90, categoria: "hogar-cocina-belleza", foto: "148-taburete-plegable-atlanta", marca: "Livarno Home", descripcion: "Estructura cruzada y asiento textil; para balcón, jardín o terraza." },

  // — Tecnología y movilidad —
  { id: 149, nombre: "Selector HDMI 3 entradas / 1 salida", precio: 200, categoria: "tecnologia-movilidad", foto: "149-selector-hdmi-3-entradas-1-salida", marca: "UGREEN", descripcion: "Para tres fuentes HDMI y una pantalla; hasta 4K a 30 Hz." },
  { id: 150, nombre: "Hub USB-C de 4 puertos USB 3.0", precio: 180, categoria: "tecnologia-movilidad", foto: "150-hub-usb-c-de-4-puertos", marca: "UGREEN", descripcion: "Conector USB-C y cuatro puertos USB-A 3.0 de hasta 5 Gb/s." },
  { id: 151, nombre: "Adaptador USB Bluetooth 5.4", precio: 100, categoria: "tecnologia-movilidad", foto: "151-adaptador-usb-bluetooth-5-4", marca: "UGREEN", descripcion: "Alcance de hasta 20 m; para periféricos compatibles, incluido audio." },
  { id: 152, nombre: "Celular plegable FLIPbasic", precio: 250, categoria: "tecnologia-movilidad", foto: "152-celular-plegable-flipbasic", marca: "emporia", descripcion: "Teléfono plegable con pantalla y teclado físico. Red 2G GSM 900/1800 MHz." },
  { id: 153, nombre: "Equipo de conexión Bbox", precio: 65, categoria: "tecnologia-movilidad", foto: "153-equipo-de-conexion-bbox", marca: "Bouygues Telecom", descripcion: "Equipo de conexión Bbox, del mercado francés." },
  { id: 154, nombre: "Pantalla multimedia para auto con marco", precio: 500, categoria: "tecnologia-movilidad", foto: "154-pantalla-multimedia-para-auto-con-marco", estado: "Usado, buen estado", descripcion: "Pantalla táctil con marco de dos orificios y arnés de conexión." },
  { id: 155, nombre: "Fundas para asientos de auto, 12 piezas", precio: 350, categoria: "tecnologia-movilidad", foto: "155-fundas-para-asientos-de-auto-12", marca: "Ultimate Speed", descripcion: "Juego de 12 piezas para asientos de auto." },
  { id: 156, nombre: "Casco abierto H589", precio: 300, categoria: "tecnologia-movilidad", foto: "156-casco-abierto-h589", marca: "Ultimate Speed", descripcion: "Casco abierto tipo jet con visor." },
  { id: 157, nombre: "Sillín de bicicleta negro", precio: 95, categoria: "tecnologia-movilidad", foto: "157-sillin-de-bicicleta-negro", marca: "Crivit", descripcion: "Apertura central y perfil ancho acolchado." },
  { id: 158, nombre: "Proyector de estrellas Astronauts", precio: 280, categoria: "tecnologia-movilidad", foto: "158-proyector-de-estrellas-astronauts", descripcion: "Figura de astronauta que proyecta un cielo de estrellas en la habitación." },
  { id: 159, nombre: "Máquina de niebla portátil Smoke S", precio: 380, categoria: "tecnologia-movilidad", foto: "159-maquina-de-niebla-portatil-smoke-s", estado: "Usado, como nuevo", descripcion: "Equipo de mano con tubo flexible para dirigir el humo; incluye estuche." },
  { id: 160, nombre: "Mininevera portátil negra", precio: 320, categoria: "tecnologia-movilidad", foto: "160-mininevera-portatil-negra", marca: "Wannyton", descripcion: "Mininevera compacta negra con asa superior." },
  { id: 161, nombre: "Trituradora de papel de corte cruzado", precio: 250, categoria: "tecnologia-movilidad", foto: "161-trituradora-de-papel-de-corte-cruzado", marca: "Expertiz", descripcion: "Corte cruzado, depósito integrado y asa." },

  // — Herramientas y jardín —
  { id: 162, nombre: "Cortasetos telescópico FBT-THT001, 20 V", precio: 560, categoria: "herramientas-jardin", foto: "162-cortasetos-telescopico-fbt-tht001-20-v", marca: "Ferrex", descripcion: "Longitud total 2,97 m; cabezal con 11 posiciones y corte de hasta 12 mm." },
  { id: 163, nombre: "Limpiador de juntas a batería", precio: 250, categoria: "herramientas-jardin", foto: "163-limpiador-de-juntas-a-bateria", marca: "Ferrex", descripcion: "Para juntas entre baldosas o adoquines." },
  { id: 164, nombre: "Cortasetos eléctrico Hedgeraker", precio: 550, categoria: "herramientas-jardin", foto: "164-cortasetos-electrico-hedgeraker", marca: "Einhell", estado: "Usado, aceptable", descripcion: "Cuchilla larga y empuñadura envolvente. Muy usado y gastado." },
  { id: 165, nombre: "Amoladora angular a batería, 20 V", precio: 499, categoria: "herramientas-jardin", foto: "165-amoladora-angular-a-bateria-20-v", marca: "Ferrex", estado: "Usado, como nuevo", descripcion: "Plataforma Li-ion Ferrex de 20 V. Batería no incluida, según la caja." },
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

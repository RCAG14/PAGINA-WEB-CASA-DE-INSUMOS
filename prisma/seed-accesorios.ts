/**
 * Carga inicial del catálogo de accesorios en la base de datos.
 *
 *   npx tsx prisma/seed-accesorios.ts
 *
 * Solo CREA los productos que faltan (por número de catálogo): no pisa los que
 * ya existen, así que se puede volver a correr sin perder lo editado en el panel.
 */
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { ACCESORIOS_INICIALES } from "./data/accesorios-iniciales";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL no está configurada.");
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) });

function slugify(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .split("-")
    .slice(0, 8)
    .join("-");
}

async function main() {
  const existentes = await prisma.accesorio.findMany({ select: { numero: true, slug: true } });
  const numeros = new Set(existentes.map((e) => e.numero));
  const slugs = new Set(existentes.map((e) => e.slug));

  let creados = 0;
  for (const p of ACCESORIOS_INICIALES) {
    if (numeros.has(p.id)) continue;

    let slug = slugify(p.nombre);
    if (slugs.has(slug)) slug = `${slug}-${p.id}`;
    slugs.add(slug);

    const archivos = p.fotos ?? (p.foto ? [`${p.foto}-profesional.jpg`, `${p.foto}-en-uso.jpg`] : []);

    await prisma.accesorio.create({
      data: {
        numero: p.id,
        slug,
        nombre: p.nombre,
        categoria: p.categoria,
        precio: p.precio,
        marca: p.marca ?? null,
        estado: p.estado ?? null,
        descripcion: p.descripcion ?? null,
        fotos: archivos.map((a) => `/accesorios/${a}`),
        stock: null,
      },
    });
    creados++;
  }

  console.log(`Accesorios creados: ${creados}. Ya existían: ${numeros.size}.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

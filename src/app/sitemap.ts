import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cajas, accesorios] = await Promise.all([
    prisma.caja.findMany({
      select: { slug: true, actualizado_en: true },
      orderBy: { actualizado_en: "desc" },
    }),
    prisma.accesorio.findMany({
      where: { activo: true },
      select: { slug: true, actualizado_en: true },
      orderBy: { numero: "asc" },
    }),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/cajas-devoluciones-amazon-bolivia`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/desarrollo-web`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/accesorios`, changeFrequency: "weekly", priority: 0.8 },
  ];

  const productRoutes: MetadataRoute.Sitemap = cajas.map((caja) => ({
    url: `${SITE_URL}/productos/${caja.slug}`,
    lastModified: caja.actualizado_en,
    changeFrequency: "daily",
    priority: 0.7,
  }));

  const accesorioRoutes: MetadataRoute.Sitemap = accesorios.map((a) => ({
    url: `${SITE_URL}/accesorios/${a.slug}`,
    lastModified: a.actualizado_en,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...productRoutes, ...accesorioRoutes];
}

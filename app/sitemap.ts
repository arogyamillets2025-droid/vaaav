import type { MetadataRoute } from "next";
import { products } from "@/src/data/products";
import { siteConfig } from "@/src/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/products",
    "/visit-india",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/shipping-refund",
  ].map((path) => ({
    url: `${siteConfig.domain}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const productPages = products.map((p) => ({
    url: `${siteConfig.domain}/products/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...productPages];
}

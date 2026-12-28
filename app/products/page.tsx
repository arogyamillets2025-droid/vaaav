import type { Metadata } from "next";
import { Suspense } from "react";
import ProductCatalog from "@/src/components/ProductCatalog";
import { products } from "@/src/data/products";
import { siteConfig } from "@/src/data/site";

export const metadata: Metadata = {
  title: "All Products — Forest, Medicinal & Natural Food Crops",
  description:
    "Browse authentic Indian forest & medicinal products and natural food crops: wild honey, Ayurvedic herbs, Lakadong turmeric, cardamom, millets and more. INR / USD pricing, WhatsApp ordering and export quotes.",
  alternates: { canonical: `${siteConfig.domain}/products` },
  openGraph: {
    title: "All Products | VAAAV Natural FPCL",
    description:
      "Authentic Indian forest, medicinal and food-crop products from a farmer-owned company. Buy online or request bulk/export quotes.",
    url: `${siteConfig.domain}/products`,
  },
};

export default function ProductsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "VAAAV Natural Product Catalog",
    numberOfItems: products.length,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${siteConfig.domain}/products/${p.slug}`,
      name: p.name,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-forest-800 py-14 text-cream-50 md:py-20">
        <div className="container-wide">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest-300">
            Product Catalog
          </p>
          <h1 className="mt-3 max-w-2xl text-cream-50">
            Forest, Medicinal & Natural Food Products
          </h1>
          <p className="mt-4 max-w-2xl text-cream-100/85">
            Every listing is traceable to a farmer cluster or tribal
            collection centre. Search, filter, and compare in INR or USD —
            then order via WhatsApp or request a bulk/export quote.
          </p>
        </div>
      </section>

      <div className="pt-8">
        <Suspense
          fallback={
            <div className="container-wide pb-20">
              <div className="grid animate-pulse gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="aspect-[4/5] rounded-2xl bg-cream-100" />
                ))}
              </div>
            </div>
          }
        >
          <ProductCatalog />
        </Suspense>
      </div>
    </>
  );
}

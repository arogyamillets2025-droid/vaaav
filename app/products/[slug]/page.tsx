import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  Leaf,
  MapPin,
  PackageCheck,
  FlaskConical,
  Sprout,
  ShieldAlert,
} from "lucide-react";
import { products, getProductBySlug } from "@/src/data/products";
import { siteConfig } from "@/src/data/site";
import ProductActions from "@/src/components/ProductActions";

interface Params {
  slug: string;
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Product not found" };

  const title = `${product.name}${product.englishName ? ` — ${product.englishName}` : ""} | ${product.subCategory}`;
  const description = `${product.shortDescription} ${product.restricted ? "Inquiry-only supply for qualified practitioners and verified industrial buyers." : "Order via WhatsApp or request a bulk/export quote."} Supplied by VAAAV Natural FPCL.`;

  return {
    title,
    description,
    alternates: { canonical: `${siteConfig.domain}/products/${product.slug}` },
    openGraph: {
      title,
      description,
      url: `${siteConfig.domain}/products/${product.slug}`,
      type: "website",
      images: [{ url: product.imageUrl, alt: product.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [product.imageUrl],
    },
  };
}

export default function ProductDetailPage({ params }: { params: Params }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.imageUrl,
    description: product.shortDescription,
    brand: { "@type": "Brand", name: siteConfig.name },
    category: product.subCategory,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.priceINR,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `${siteConfig.domain}/products/${product.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="border-b border-forest-100 bg-cream-100 py-3">
        <ol className="container-wide flex items-center gap-1.5 text-sm text-muted-foreground">
          <li>
            <Link href="/" className="hover:text-forest-700">Home</Link>
          </li>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <li>
            <Link href="/products" className="hover:text-forest-700">Products</Link>
          </li>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <li className="truncate font-medium text-forest-800">{product.name}</li>
        </ol>
      </nav>

      <article className="container-wide grid gap-10 py-10 lg:grid-cols-2 lg:py-16">
        {/* Image */}
        <div className="animate-fade-up">
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-cream-100 shadow-md">
            <Image
              src={product.imageUrl}
              alt={product.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <span className="absolute left-4 top-4 rounded-full bg-forest-900/85 px-3 py-1.5 text-xs font-medium text-cream-50 backdrop-blur">
              {product.category === "medicinal" ? "Forest & Medicinal" : "Natural Food Crop"}
            </span>
            {product.restricted && (
              <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-amber-500 px-3 py-1.5 text-xs font-semibold text-amber-950 shadow">
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden /> Inquiry Only
              </span>
            )}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2.5 rounded-xl bg-cream-100 p-3.5">
              <FlaskConical className="h-5 w-5 shrink-0 text-forest-700" aria-hidden />
              Lab-tested batch
            </div>
            <div className="flex items-center gap-2.5 rounded-xl bg-cream-100 p-3.5">
              <Sprout className="h-5 w-5 shrink-0 text-forest-700" aria-hidden />
              Farmer / tribal sourced
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="animate-fade-up animate-fade-up-delay-1">
          <p className="text-sm font-medium uppercase tracking-wide text-earth-600">
            {product.subCategory}
          </p>
          <h1 className="mt-2 text-forest-900">{product.name}</h1>
          <p className="mt-2 text-sm italic text-muted-foreground">
            <strong className="not-italic text-forest-700">English:</strong> {product.englishName ?? product.name}
            {" · "}
            <strong className="text-forest-700">Botanical:</strong> {product.botanicalName}
          </p>

          <p className="mt-6 leading-relaxed text-foreground/90">{product.description}</p>

          <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
            <div className="rounded-xl border border-forest-100 p-4">
              <dt className="flex items-center gap-1.5 font-medium text-forest-800">
                <PackageCheck className="h-4 w-4" aria-hidden /> Pack sizes
              </dt>
              <dd className="mt-1 text-muted-foreground">{product.packSize}</dd>
            </div>
            <div className="rounded-xl border border-forest-100 p-4">
              <dt className="flex items-center gap-1.5 font-medium text-forest-800">
                <MapPin className="h-4 w-4" aria-hidden /> Origin
              </dt>
              <dd className="mt-1 text-muted-foreground">{product.origin ?? "India"}</dd>
            </div>
          </dl>

          <div className="mt-8">
            <h2 className="text-xl text-forest-800">Traditional Uses & Applications</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {product.uses.map((u) => (
                <li key={u} className="flex items-start gap-2 text-sm text-foreground/90">
                  <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden />
                  {u}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      {/* Sticky buy bar (mobile) / action panel */}
      <section className="border-t border-forest-100 bg-cream-100 py-10">
        <div className="container-wide grid gap-10 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <h2 className="text-xl text-forest-800">
              {product.restricted ? "Inquiry & Supply Process" : "Order & Payment Options"}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {product.restricted
                ? "Restricted botanicals are not sold for direct retail. Share your credentials and intended application — our compliance desk responds with documentation, pricing, and supply terms."
                : "Pay securely online via Razorpay, or order directly on WhatsApp — our team confirms stock, packing, and dispatch personally."}
            </p>
            <div className="mt-6 max-w-md">
              <ProductActions product={product} />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-xl text-forest-800">Quality You Can Verify</h2>
            <ul className="mt-4 space-y-3 text-sm text-foreground/90">
              {product.restricted && (
                <li className="rounded-xl border border-amber-500/40 bg-amber-50 p-4">
                  <strong className="text-amber-900">Restricted supply:</strong> {product.safetyNote ?? "Qualified practitioner / verified industrial use only."} Documentation of credentials may be requested before an order is accepted.
                </li>
              )}
              <li className="rounded-xl bg-card p-4 shadow-sm">
                Every batch is lab-tested for purity and heavy metals; certificates of analysis available on request.
              </li>
              <li className="rounded-xl bg-card p-4 shadow-sm">
                Export-standard, food-grade packaging with lot numbers and full traceability to source.
              </li>
              <li className="rounded-xl bg-card p-4 shadow-sm">
                As a Farmer Producer Company, we buy directly from growers — better prices for them, honest prices for you.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="container-wide py-14">
          <h2 className="text-2xl text-forest-800">You May Also Like</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.id}
                href={`/products/${p.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-forest-100 bg-card p-4 shadow-sm transition hover:shadow-md"
              >
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-cream-100">
                  <Image
                    src={p.imageUrl}
                    alt={p.imageAlt}
                    fill
                    sizes="64px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </span>
                <span>
                  <span className="block font-medium text-forest-800 group-hover:text-forest-600">
                    {p.name}
                  </span>
                  <span className="mt-0.5 line-clamp-1 block text-xs text-muted-foreground">
                    {p.shortDescription}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

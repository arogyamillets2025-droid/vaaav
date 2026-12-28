import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  HeartHandshake,
  MapPin,
  Plane,
  ShieldCheck,
  Sprout,
  Users,
  FlaskConical,
} from "lucide-react";
import { products } from "@/src/data/products";
import ProductCard from "@/src/components/ProductCard";

export const revalidate = 3600;

const badges = [
  { icon: ShieldCheck, label: "Farmer Producer Company (FPCL)", note: "Registered under the Companies Act, India" },
  { icon: Users, label: "Farmer & Tribal Owned", note: "Profits return to producing communities" },
  { icon: FlaskConical, label: "Lab-Tested Batches", note: "Certificates of analysis on request" },
  { icon: Award, label: "Export-Ready Packaging", note: "Food-grade, export-standard packing" },
];

export default function HomePage() {
  const featured = products.filter((p) => p.featured);
  const medicinal = products.filter((p) => p.category === "medicinal").length;
  const food = products.filter((p) => p.category === "food").length;

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-forest-900 text-cream-50">
        <Image
          src="https://images.pexels.com/photos/36536947/pexels-photo-36536947.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt="Lush green Indian forest landscape"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-900/70 via-forest-900/60 to-forest-900" />
        <div className="container-wide relative flex min-h-[72vh] flex-col items-center justify-center py-24 text-center">
          <p className="animate-fade-up rounded-full border border-cream-50/30 bg-forest-800/50 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-cream-100 backdrop-blur">
            Farmer Producer Company Limited · India
          </p>
          <h1 className="animate-fade-up animate-fade-up-delay-1 mt-6 max-w-3xl font-display text-4xl font-bold leading-tight md:text-6xl">
            Authentic Forest, Medicinal & Food Products — Straight From India&apos;s Soil
          </h1>
          <p className="animate-fade-up animate-fade-up-delay-2 mt-6 max-w-2xl text-base leading-relaxed text-cream-100/90 md:text-lg">
            VAAAV Natural FPCL connects global buyers with farmer-owned
            collections of wild honey, Ayurvedic herbs, high-curcumin turmeric,
            single-origin spices, and heritage grains. Buy online, or come to
            India and see it yourself.
          </p>
          <div className="animate-fade-up animate-fade-up-delay-3 mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cream-50 px-7 py-3.5 text-sm font-semibold text-forest-900 transition hover:bg-white hover:shadow-lg"
            >
              Browse Products <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/visit-india"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream-50/50 px-7 py-3.5 text-sm font-semibold text-cream-50 backdrop-blur transition hover:bg-cream-50/10"
            >
              <Plane className="h-4 w-4" aria-hidden /> Plan Your Visit to India
            </Link>
          </div>
        </div>
      </section>

      {/* ============ TRUST BADGES ============ */}
      <section aria-label="Why trust VAAAV Natural" className="border-b border-forest-100 bg-cream-100">
        <div className="container-wide grid grid-cols-1 gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {badges.map((b) => (
            <div key={b.label} className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest-700 text-cream-50">
                <b.icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-semibold text-forest-800">{b.label}</p>
                <p className="text-xs text-muted-foreground">{b.note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ CATEGORY CARDS ============ */}
      <section className="container-wide py-16 md:py-24">
        <h2 className="text-center">Explore Our Two Worlds</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">
          From deep-forest botanicals to heritage food crops — every product is
          traceable to the farmer or tribal cluster that produced it.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {/* Medicinal card */}
          <Link href="/products?category=medicinal" className="group relative overflow-hidden rounded-3xl shadow-md transition hover:shadow-xl">
            <div className="relative aspect-[4/3] md:aspect-[16/10]">
              <Image
                src="https://images.pexels.com/photos/12255178/pexels-photo-12255178.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Forest and medicinal herbal products including powders and dried herbs"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/30 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-7 text-cream-50">
              <p className="text-xs font-semibold uppercase tracking-widest text-cream-200">
                {medicinal} product lines · Inquiry-only for restricted botanicals
              </p>
              <h3 className="mt-2 text-cream-50">Forest & Medicinal Products</h3>
              <p className="mt-2 text-sm text-cream-100/85">
                Wild honey, Ayurvedic herbs, classical formulations, gums & resins.
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                Explore the range
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </div>
          </Link>

          {/* Food card */}
          <Link href="/products?category=food" className="group relative overflow-hidden rounded-3xl shadow-md transition hover:shadow-xl">
            <div className="relative aspect-[4/3] md:aspect-[16/10]">
              <Image
                src="https://images.pexels.com/photos/6220710/pexels-photo-6220710.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Natural food crops from India including turmeric, grains and spices"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-earth-700/90 via-earth-700/30 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-7 text-cream-50">
              <p className="text-xs font-semibold uppercase tracking-widest text-cream-200">
                {food}+ product lines · Grows to 100
              </p>
              <h3 className="mt-2 text-cream-50">Natural Food Crops</h3>
              <p className="mt-2 text-sm text-cream-100/85">
                Lakadong turmeric, bold cardamom, heritage rice, millets & pulses.
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                Explore the range
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* ============ FEATURED PRODUCTS ============ */}
      <section className="bg-cream-100 py-16 md:py-24">
        <div className="container-wide">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-forest-800">Featured This Season</h2>
              <p className="mt-2 text-muted-foreground">
                Hand-picked lots our sourcing team is most proud of right now.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest-700 hover:text-earth-600"
            >
              View all {products.length} products <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} currency="INR" />
            ))}
          </div>
        </div>
      </section>

      {/* ============ VISIT INDIA CTA ============ */}
      <section className="relative overflow-hidden bg-forest-800 text-cream-50">
        <Image
          src="https://images.pexels.com/photos/13291279/pexels-photo-13291279.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt="Misty green mountains and forests of India"
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="container-wide relative grid gap-10 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest-300">
              For international buyers
            </p>
            <h2 className="mt-3 text-cream-50">See It Before You Ship It. Visit Us in India.</h2>
            <p className="mt-4 max-w-lg text-cream-100/90">
              Walk our collection centres, meet the farmer clusters, inspect
              lots in person, and taste before you commit. We help with
              invitations, airport pickup guidance, and a full farm-to-warehouse
              itinerary.
            </p>
            <Link
              href="/visit-india"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream-50 px-7 py-3.5 text-sm font-semibold text-forest-900 transition hover:bg-white"
            >
              <MapPin className="h-4 w-4" aria-hidden /> Plan Your Visit
            </Link>
          </div>
          <ul className="space-y-4">
            {[
              { icon: Plane, text: "Airport & logistics guidance for international arrivals" },
              { icon: Sprout, text: "Farm, forest-collection & warehouse tours" },
              { icon: HeartHandshake, text: "Face-to-face bulk and export negotiations" },
            ].map((item) => (
              <li key={item.text} className="flex items-center gap-4 rounded-2xl bg-forest-900/50 p-4 backdrop-blur">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cream-50 text-forest-800">
                  <item.icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="text-sm md:text-base">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

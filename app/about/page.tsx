import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Users,
  ShieldCheck,
  FlaskConical,
  PackageCheck,
  FileCheck,
  Globe,
  HeartHandshake,
  Recycle,
} from "lucide-react";
import { siteConfig } from "@/src/data/site";

export const metadata: Metadata = {
  title: "About Us & Quality — What is an FPCL?",
  description:
    "VAAAV Natural is a Farmer Producer Company Limited (FPCL) — farmer-owned, lab-tested, and export-ready. Learn about our sourcing transparency, quality standards, and packaging.",
  alternates: { canonical: `${siteConfig.domain}/about` },
  openGraph: {
    title: "About Us & Quality | VAAAV Natural FPCL",
    description:
      "A farmer-owned Indian company supplying authentic forest, medicinal and food-crop products with lab-tested quality and export-ready packaging.",
    url: `${siteConfig.domain}/about`,
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-forest-800 py-16 text-cream-50 md:py-24">
        <Image
          src="https://images.pexels.com/photos/1273246/pexels-photo-1273246.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt="Green plantations in India at sunrise"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="container-wide relative">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest-300">
            About Us & Quality
          </p>
          <h1 className="mt-3 max-w-3xl text-cream-50">
            Farmer-Owned. Lab-Tested. Globally Trusted.
          </h1>
          <p className="mt-5 max-w-2xl text-cream-100/90">
            We are {siteConfig.legalName} — a company built by farmers, for
            farmers, bringing India&apos;s forest and farm wealth to the world
            without middlemen, dilution, or compromise.
          </p>
        </div>
      </section>

      {/* What is an FPCL */}
      <section className="container-wide py-16 md:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <h2>What is an FPCL? (Explained Simply)</h2>
            <div className="mt-6 space-y-4 text-foreground/90 leading-relaxed">
              <p>
                <strong>FPCL</strong> stands for <strong>Farmer Producer
                Company Limited</strong> — a special type of company created
                under Indian law that is <em>owned and governed by the farmers
                and forest collectors themselves</em>.
              </p>
              <p>
                Think of it as a cooperative with the professionalism of a
                company: growers pool their produce, share processing and
                export infrastructure, and sell directly to buyers in India
                and abroad. There are no layers of brokers between the person
                who grew or collected your product and you.
              </p>
              <p>
                For you as a buyer, that means three things: <strong>better
                prices</strong> (no middleman margin), <strong>real
                traceability</strong> (we know every cluster by name), and
                <strong> accountability</strong> — profits flow back to the
                producing communities, not distant shareholders.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: Users, label: "Farmer & tribal ownership" },
                { icon: Globe, label: "Direct export capability" },
                { icon: HeartHandshake, label: "Fair, transparent pricing" },
                { icon: Recycle, label: "Sustainable collection methods" },
              ].map((i) => (
                <div key={i.label} className="flex items-center gap-3 rounded-xl bg-cream-100 p-4">
                  <i.icon className="h-5 w-5 shrink-0 text-forest-700" aria-hidden />
                  <span className="text-sm font-medium text-forest-800">{i.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-forest-100 bg-cream-100 p-8 shadow-sm">
            <h3 className="text-xl text-forest-800">Our Sourcing Footprint</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              We work across India&apos;s key biodiversity and farming belts —
              from the turmeric hills of Meghalaya and the spice estates of
              Kerala to the honey and medicinal-plant forests of central India.
              Each supply chain has a named lead farmer or collection centre.
            </p>
            <ul className="mt-6 space-y-4">
              {[
                "Named farmer clusters for every crop and botanical",
                "Forest produce collected under sustainable, supervised tapping",
                "Season-forward purchase commitments to growers",
                "Batch-level traceability from collection to packing",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm text-foreground/90">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-forest-600" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Quality & standards */}
      <section className="bg-cream-100 py-16 md:py-24">
        <div className="container-wide">
          <h2 className="text-forest-800">Quality, Packaging & Export Standards</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            The framework we hold every batch to. Certification documents and
            lab reports are shared on request for any order.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: FlaskConical,
                title: "Lab-Tested Batches",
                body: "Every commercial lot is tested for purity, moisture, and heavy metals. Certificates of Analysis (COA) accompany shipments on request.",
              },
              {
                icon: PackageCheck,
                title: "Export Packaging",
                body: "Food-grade inner liners, export cartons or fiber drums, desiccant protection, and clear lot marking. Retail private-label packing available.",
              },
              {
                icon: FileCheck,
                title: "Export Documentation",
                body: "Commercial invoice, packing list, certificate of origin, phytosanitary certificate, and COA — prepared in-house for smooth customs clearance.",
              },
              {
                icon: ShieldCheck,
                title: "Compliance",
                body: "Registered Farmer Producer Company under the Companies Act, India. FSSAI-compliant food handling; organic certification in progress for key lines (placeholder).",
              },
            ].map((q) => (
              <div key={q.title} className="rounded-2xl border border-forest-100 bg-card p-7 shadow-sm transition hover:shadow-md">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-700 text-cream-50">
                  <q.icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg text-forest-800">{q.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{q.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-wide py-16 text-center md:py-24">
        <h2>Let&apos;s Build a Supply Chain You Can Stand Behind</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Whether you need a single carton or a container a month, start a
          conversation — we respond personally, not with auto-quotes.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-full bg-forest-700 px-7 py-3.5 text-sm font-semibold text-cream-50 transition hover:bg-forest-600"
          >
            Explore the Catalog
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border border-forest-700 px-7 py-3.5 text-sm font-semibold text-forest-800 transition hover:bg-forest-50"
          >
            Talk to Our Team
          </Link>
        </div>
      </section>
    </>
  );
}

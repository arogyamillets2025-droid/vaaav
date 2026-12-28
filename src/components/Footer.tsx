import Link from "next/link";
import { Leaf, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/src/data/site";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/products", label: "All Products" },
      { href: "/products?category=medicinal", label: "Forest & Medicinal" },
      { href: "/products?category=food", label: "Natural Food Crops" },
      { href: "/visit-india", label: "Plan Your Visit to India" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About Us & Quality" },
      { href: "/contact", label: "Contact Us" },
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms & Conditions" },
      { href: "/shipping-refund", label: "Shipping & Refund Policy" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-forest-900 text-cream-100">
      <div className="container-wide grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-50 text-forest-800">
              <Leaf className="h-5 w-5" aria-hidden />
            </span>
            <span className="font-display text-lg font-bold">{siteConfig.name}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream-100/80">
            {siteConfig.legalName} — a farmer-owned company bringing authentic
            Indian forest, medicinal, and food-crop products to buyers in India
            and around the world.
          </p>
          <ul className="mt-6 space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-forest-300" aria-hidden />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-forest-300" aria-hidden />
              <span>{siteConfig.phone}</span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest-300" aria-hidden />
              <span>{siteConfig.address}</span>
            </li>
          </ul>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-forest-300">
              {col.title}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-cream-100/85 transition hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-forest-800 py-5">
        <p className="container-wide text-center text-xs text-cream-100/60">
          © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved. · vaaavnaturalfpcl.com
        </p>
      </div>
    </footer>
  );
}

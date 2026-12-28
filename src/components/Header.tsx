"use client";

import Link from "next/link";
import { Leaf, Menu, X } from "lucide-react";
import { useState } from "react";
import { whatsappLink } from "@/src/data/site";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/visit-india", label: "Plan Your Visit" },
  { href: "/about", label: "About & Quality" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-forest-100 bg-cream-50/95 backdrop-blur supports-[backdrop-filter]:bg-cream-50/80">
      <div className="container-wide flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-700 text-cream-50">
            <Leaf className="h-5 w-5" aria-hidden />
          </span>
          <span className="font-display text-lg font-bold text-forest-800">
            VAAAV Natural
            <span className="block text-[10px] font-medium uppercase tracking-widest text-forest-500">
              Farmer Producer Co.
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-forest-800 transition-colors hover:text-earth-600"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={whatsappLink("Hello VAAAV Natural, I would like to enquire about your products.")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-forest-700 px-4 py-2 text-sm font-semibold text-cream-50 transition hover:bg-forest-600"
          >
            WhatsApp Us
          </a>
        </nav>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-forest-800 hover:bg-forest-100 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-forest-100 bg-cream-50 px-4 pb-4 pt-2 lg:hidden" aria-label="Mobile">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-forest-800 hover:bg-forest-100"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={whatsappLink("Hello VAAAV Natural, I would like to enquire about your products.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block rounded-full bg-forest-700 px-4 py-2.5 text-center text-sm font-semibold text-cream-50"
          >
            WhatsApp Us
          </a>
        </nav>
      )}
    </header>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Plane,
  CalendarCheck,
  MapPin,
  ShieldCheck,
  Languages,
  ClipboardList,
  Stethoscope,
  Luggage,
} from "lucide-react";
import { siteConfig, whatsappLink } from "@/src/data/site";

export const metadata: Metadata = {
  title: "Plan Your Visit to India — Buyer Inspection Trips",
  description:
    "A practical guide for international buyers visiting India to inspect and purchase forest, medicinal and food products from VAAAV Natural FPCL. Appointment booking, airports, travel notes, and visa tips.",
  alternates: { canonical: `${siteConfig.domain}/visit-india` },
  openGraph: {
    title: "Plan Your Visit to India | VAAAV Natural FPCL",
    description:
      "Inspect our farm and forest collections in person. Appointment booking, airport guidance and travel notes for international buyers.",
    url: `${siteConfig.domain}/visit-india`,
  },
};

const steps = [
  {
    icon: CalendarCheck,
    title: "1. Book an appointment",
    body: "Use the booking calendar below to pick a date, or message us on WhatsApp. We confirm within one business day and send an official invitation letter you can use for your business visa.",
  },
  {
    icon: ClipboardList,
    title: "2. Tell us what you want to see",
    body: "Farms, forest collection centres, processing units, or warehouse stock — we build a one-to-three-day itinerary around the products you're interested in.",
  },
  {
    icon: Plane,
    title: "3. Fly in & we receive you",
    body: "Land at the nearest major airport (see locations below). We coordinate pickup guidance, local transport suggestions, and accommodation in the town nearest our facility.",
  },
  {
    icon: ShieldCheck,
    title: "4. Inspect, taste, negotiate",
    body: "Sample lots, verify lab reports, meet the grower clusters, and negotiate bulk or export terms face to face. Most visits close with signed supply agreements.",
  },
];

const airports = [
  {
    code: "PLACEHOLDER",
    name: "Nearest major airport — e.g. Nagpur (NAG)",
    note: "Closest hub to our central-India operations. Direct flights from Delhi, Mumbai, Dubai, and Doha. Approx. travel to our facility: PLACEHOLDER hours by road.",
  },
  {
    code: "PLACEHOLDER",
    name: "Alternative airport — e.g. Mumbai (BOM)",
    note: "Largest international gateway in western India, ideal for combining your visit with spice-market sourcing in Mumbai.",
  },
  {
    code: "PLACEHOLDER",
    name: "Regional connectivity — e.g. Raipur (RPR)",
    note: "Useful for forest-belt collection centres. Domestic connections via Delhi, Mumbai, and Hyderabad.",
  },
];

export default function VisitIndiaPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-forest-900 py-16 text-cream-50 md:py-24">
        <Image
          src="https://images.pexels.com/photos/13300360/pexels-photo-13300360.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt="Aerial view of dense Indian jungle foliage"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="container-wide relative">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest-300">
            For International Buyers
          </p>
          <h1 className="mt-3 max-w-3xl text-cream-50">
            Plan Your Visit to India
          </h1>
          <p className="mt-5 max-w-2xl text-cream-100/90">
            Buying botanicals and food crops across borders is built on trust.
            We invite every serious buyer to come and see the source with their
            own eyes — here is everything you need to plan the trip.
          </p>
        </div>
      </section>

      {/* Booking embed placeholder */}
      <section className="container-wide -mt-10 relative z-10">
        <div className="rounded-3xl border border-forest-100 bg-card p-8 shadow-lg">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-2xl text-forest-800">Book an Appointment</h2>
            <span className="badge-trust">Cal.com / Calendly embed goes here</span>
          </div>
          <div className="mt-6 flex min-h-[300px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-forest-300 bg-cream-100 text-center">
            <CalendarCheck className="h-10 w-10 text-forest-500" aria-hidden />
            <p className="mt-3 font-medium text-forest-800">
              Your scheduling widget will appear here
            </p>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Once you share your Cal.com or Calendly link, it drops straight
              into this space. Until then, book instantly on WhatsApp.
            </p>
            <a
              href={whatsappLink("Hello VAAAV Natural! I would like to schedule a visit to your facility in India.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-forest-700 px-6 py-3 text-sm font-semibold text-cream-50 transition hover:bg-forest-600"
            >
              Book via WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="container-wide py-16 md:py-24">
        <h2>How a Buyer Visit Works</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {steps.map((s) => (
            <div key={s.title} className="rounded-2xl border border-forest-100 bg-card p-7 shadow-sm transition hover:shadow-md">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-700 text-cream-50">
                <s.icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-4 text-forest-800">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Airports & locations */}
      <section className="bg-cream-100 py-16 md:py-24">
        <div className="container-wide">
          <h2 className="text-forest-800">Getting Here — Airports & Locations</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Exact addresses and distances are placeholders until your team
            finalises them — they drop straight into these cards.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {airports.map((a) => (
              <div key={a.name} className="rounded-2xl border border-forest-100 bg-card p-7 shadow-sm">
                <span className="inline-flex items-center rounded-full bg-forest-100 px-3 py-1 text-xs font-bold tracking-widest text-forest-700">
                  {a.code}
                </span>
                <h3 className="mt-4 text-lg text-forest-800">{a.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-forest-100 bg-card p-5 text-sm text-muted-foreground">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-earth-600" aria-hidden />
            <span>
              <strong className="text-forest-800">Our facility:</strong> {siteConfig.address}
            </span>
          </div>
        </div>
      </section>

      {/* Travel notes */}
      <section className="container-wide py-16 md:py-24">
        <h2>Travel Notes for Visitors</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: ClipboardList,
              title: "Visa",
              body: "Most nationalities need a visa. Apply for an e-Business visa for trade meetings — we provide an invitation letter to support your application.",
            },
            {
              icon: Stethoscope,
              title: "Health",
              body: "Carry routine medications and basic travel insurance. Tap water isn't advised for visitors; bottled water is widely available.",
            },
            {
              icon: Languages,
              title: "Language & money",
              body: "English and Hindi are widely spoken. Cards work in cities, but carry some Indian Rupees (INR) for rural travel and local markets.",
            },
            {
              icon: Luggage,
              title: "Best months",
              body: "October to March is cool and pleasant — also harvest season for many of our forest products. Avoid peak summer for farm visits.",
            },
          ].map((n) => (
            <div key={n.title} className="rounded-2xl border border-forest-100 bg-card p-6 shadow-sm">
              <n.icon className="h-6 w-6 text-forest-700" aria-hidden />
              <h3 className="mt-3 text-lg text-forest-800">{n.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{n.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl bg-forest-800 p-8 text-center text-cream-50 md:p-12">
          <h2 className="text-cream-50">Ready to see the source?</h2>
          <p className="mx-auto mt-3 max-w-xl text-cream-100/85">
            Start with a message — tell us your country, product interest, and
            rough travel window, and we&apos;ll do the rest.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={whatsappLink("Hello! I'd like to plan a buyer visit to India. My country is: ")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cream-50 px-7 py-3.5 text-sm font-semibold text-forest-900 transition hover:bg-white"
            >
              Message Us on WhatsApp
            </a>
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream-50/50 px-7 py-3.5 text-sm font-semibold text-cream-50 transition hover:bg-cream-50/10"
            >
              Browse Products First
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

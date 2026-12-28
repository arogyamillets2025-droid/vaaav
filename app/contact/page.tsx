import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import ContactForm from "@/src/components/ContactForm";
import { siteConfig, whatsappLink } from "@/src/data/site";

export const metadata: Metadata = {
  title: "Contact Us — VAAAV Natural FPCL",
  description:
    "Reach VAAAV Natural (Farmer Producer Company Limited) for retail orders, bulk quotes, export enquiries, or visit planning. WhatsApp, email, and contact form.",
  alternates: { canonical: `${siteConfig.domain}/contact` },
  openGraph: {
    title: "Contact Us | VAAAV Natural FPCL",
    description:
      "WhatsApp, email or message us for orders, bulk quotes and export enquiries.",
    url: `${siteConfig.domain}/contact`,
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-forest-800 py-14 text-cream-50 md:py-20">
        <div className="container-wide">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest-300">Contact</p>
          <h1 className="mt-3 text-cream-50">We Reply Personally. Usually Fast.</h1>
          <p className="mt-4 max-w-2xl text-cream-100/85">
            Retail order, container enquiry, or a question about visiting
            India — pick whichever channel suits you.
          </p>
        </div>
      </section>

      <section className="container-wide grid gap-12 py-14 md:py-20 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <h2 className="text-2xl text-forest-800">Reach Us Directly</h2>
          <ul className="mt-8 space-y-5">
            <li className="flex items-start gap-4 rounded-2xl border border-forest-100 bg-card p-5 shadow-sm">
              <MessageCircle className="mt-0.5 h-6 w-6 shrink-0 text-[#25D366]" aria-hidden />
              <div>
                <p className="font-medium text-forest-800">WhatsApp (fastest)</p>
                <a
                  href={whatsappLink("Hello VAAAV Natural!")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-forest-700"
                >
                  {siteConfig.phone} — chat now
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4 rounded-2xl border border-forest-100 bg-card p-5 shadow-sm">
              <Mail className="mt-0.5 h-6 w-6 shrink-0 text-forest-700" aria-hidden />
              <div>
                <p className="font-medium text-forest-800">Email</p>
                <a href={`mailto:${siteConfig.email}`} className="text-sm text-muted-foreground hover:text-forest-700">
                  {siteConfig.email}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4 rounded-2xl border border-forest-100 bg-card p-5 shadow-sm">
              <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-earth-600" aria-hidden />
              <div>
                <p className="font-medium text-forest-800">Office & warehouse</p>
                <p className="text-sm text-muted-foreground">{siteConfig.address}</p>
              </div>
            </li>
            <li className="flex items-start gap-4 rounded-2xl border border-forest-100 bg-card p-5 shadow-sm">
              <Clock className="mt-0.5 h-6 w-6 shrink-0 text-forest-700" aria-hidden />
              <div>
                <p className="font-medium text-forest-800">Hours</p>
                <p className="text-sm text-muted-foreground">
                  Monday – Saturday, 9:30 AM – 6:30 PM IST · WhatsApp answered beyond hours on best effort
                </p>
              </div>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-2xl text-forest-800">Send a Message</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Tell us what you need — we&apos;ll come back with specifics, not a brochure.
          </p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

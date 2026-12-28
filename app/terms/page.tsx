import type { Metadata } from "next";
import LegalPage, { LegalSection } from "@/src/components/LegalPage";
import { siteConfig, legalName } from "@/src/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms of use and sale for vaaavnaturalfpcl.com — orders, pricing, WhatsApp ordering, export terms, and liability for VAAAV Natural FPCL products.",
  alternates: { canonical: `${siteConfig.domain}/terms` },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="December 2026"
      intro={`These terms govern your use of vaaavnaturalfpcl.com and any purchase you make from ${legalName} ("VAAAV Natural"). By using the site or placing an order, you accept these terms.`}
    >
      <LegalSection title="1. About Us">
        <p>
          VAAAV Natural is a Farmer Producer Company Limited registered in
          India. We supply forest, medicinal, and food-crop products to retail
          and wholesale buyers in India and internationally.
        </p>
      </LegalSection>

      <LegalSection title="2. Orders & Payment">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Orders may be placed via the website, WhatsApp, or email. An order is confirmed only when we accept it and payment (or agreed advance) is received.</li>
          <li>Online payments are processed by our payment gateway partner. We do not store card or banking credentials.</li>
          <li>Prices are shown in INR (inclusive of applicable GST) and USD (for international reference). The final invoice currency and applicable taxes are confirmed at order acceptance.</li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Natural Products Disclaimer">
        <p>
          Our products are natural, agricultural, and forest-collected goods.
          Colour, aroma, texture, and composition may vary between seasons and
          batches — this is expected and is not a defect. Nothing on this site
          is medical advice; consult a qualified practitioner before using
          medicinal or botanical products therapeutically, especially if
          pregnant, nursing, or on medication.
        </p>
      </LegalSection>

      <LegalSection title="4. Export Orders">
        <p>
          International supply is typically on FOB/CIF incoterms as agreed in
          the proforma invoice. Buyers are responsible for import permits and
          compliance in their own country; we provide standard export
          documentation (invoice, packing list, certificate of origin,
          phytosanitary certificate where applicable, and COA on request).
        </p>
      </LegalSection>

      <LegalSection title="5. Intellectual Property">
        <p>
          All site content, branding, photographs, and product descriptions
          are the property of VAAAV Natural and may not be reproduced without
          written permission.
        </p>
      </LegalSection>

      <LegalSection title="6. Liability">
        <p>
          To the extent permitted by law, our liability for any claim related
          to a purchase is limited to the invoice value of that purchase. We
          are not liable for indirect or consequential losses.
        </p>
      </LegalSection>

      <LegalSection title="7. Governing Law">
        <p>
          These terms are governed by the laws of India, and disputes are
          subject to the jurisdiction of the courts at our registered office
          location in India.
        </p>
      </LegalSection>

      <LegalSection title="8. Contact">
        <p>
          Questions about these terms:{" "}
          <a className="font-medium text-forest-700 underline" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

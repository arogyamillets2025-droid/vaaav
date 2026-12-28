import type { Metadata } from "next";
import LegalPage, { LegalSection } from "@/src/components/LegalPage";
import { siteConfig, legalName } from "@/src/data/site";

export const metadata: Metadata = {
  title: "Shipping & Refund Policy",
  description:
    "Shipping, dispatch, damage, and refund policy for VAAAV Natural FPCL — domestic India and international export orders.",
  alternates: { canonical: `${siteConfig.domain}/shipping-refund` },
};

export default function ShippingRefundPage() {
  return (
    <LegalPage
      title="Shipping & Refund Policy"
      updated="December 2026"
      intro={`${legalName} ships natural products with care — and stands behind them if something goes wrong. Here is exactly how dispatch, delivery, damage, and refunds work.`}
    >
      <LegalSection title="1. Dispatch Timelines">
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Domestic (India):</strong> dispatch within 3–5 business days of payment confirmation; delivery typically 5–10 business days depending on destination.</li>
          <li><strong>International:</strong> dispatch within 7–10 business days; air freight and sea freight transit times are confirmed on the proforma invoice.</li>
          <li>Seasonal or made-to-order lots (e.g. fresh-milled powders) carry their own timeline, stated before you pay.</li>
        </ul>
      </LegalSection>

      <LegalSection title="2. Packaging">
        <p>
          All goods are sealed in food-grade, moisture-protected packaging and
          marked with batch numbers. Export orders use double-wall cartons or
          fiber drums as appropriate to the product.
        </p>
      </LegalSection>

      <LegalSection title="3. Shipping Charges">
        <p>
          Domestic shipping charges (if any) are shown at checkout or confirmed
          on WhatsApp before payment. International freight is quoted FOB/CIF
          as agreed in the proforma invoice.
        </p>
      </LegalSection>

      <LegalSection title="4. Damaged, Lost, or Wrong Items">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Report damage or shortage within 48 hours of delivery, with photos of the outer packaging and product, via WhatsApp or email.</li>
          <li>Verified damage or wrong items are replaced or refunded in full, including shipping.</li>
          <li>Lost-in-transit cases are traced with the carrier; if unresolved, a replacement or refund is issued.</li>
        </ul>
      </LegalSection>

      <LegalSection title="5. Refunds">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Refund requests are assessed within 3 business days of receiving your evidence.</li>
          <li>Approved refunds are returned through the original payment method within 7–10 business days (gateway processing may add time).</li>
          <li>Natural variation between batches (colour, aroma, texture) is not by itself grounds for refund — see our Terms & Conditions.</li>
          <li>Custom-milled, private-label, or specially packed export orders are non-returnable unless faulty.</li>
        </ul>
      </LegalSection>

      <LegalSection title="6. Cancellations">
        <p>
          Orders can be cancelled for a full refund any time before dispatch.
          After dispatch, please use the damage/return process above.
        </p>
      </LegalSection>

      <LegalSection title="7. Questions">
        <p>
          Shipping or refund questions:{" "}
          <a className="font-medium text-forest-700 underline" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>{" "}
          or WhatsApp {siteConfig.phone}.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

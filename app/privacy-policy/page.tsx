import type { Metadata } from "next";
import LegalPage, { LegalSection } from "@/src/components/LegalPage";
import { siteConfig, legalName } from "@/src/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How VAAAV Natural FPCL collects, uses, and protects your personal information across our website, WhatsApp ordering, and export documentation.",
  alternates: { canonical: `${siteConfig.domain}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      intro={`${legalName} ("VAAAV Natural", "we", "us") respects your privacy. This policy explains what information we collect when you use vaaavnaturalfpcl.com, why we collect it, and the choices you have.`}
    >
      <LegalSection title="1. Information We Collect">
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Contact details</strong> you give us: name, email, phone/WhatsApp number, country, and company name when you enquire, order, or request a quote.</li>
          <li><strong>Order details</strong>: products, quantities, shipping address, and payment reference (we never see or store your full card details — online payments are handled by our payment gateway).</li>
          <li><strong>Usage data</strong>: anonymous analytics about pages visited, approximate location (country/city level), browser, and device type.</li>
        </ul>
      </LegalSection>

      <LegalSection title="2. How We Use It">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>To answer enquiries, process orders, and arrange shipping and export documentation.</li>
          <li>To send transactional updates about your order (confirmations, dispatch, tracking).</li>
          <li>To improve the website and our product range.</li>
          <li>To send occasional product updates — only if you opt in, with a one-click unsubscribe.</li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Sharing">
        <p>
          We do not sell your data. We share only what is necessary with:
          logistics and courier partners (to deliver), our payment gateway
          (to collect payment), and statutory authorities where Indian law
          requires (e.g. export customs documentation).
        </p>
      </LegalSection>

      <LegalSection title="4. WhatsApp Communications">
        <p>
          When you message us on WhatsApp, the conversation is governed by
          WhatsApp&apos;s own privacy policy as well as ours. We keep order
          discussions for as long as needed to service your account.
        </p>
      </LegalSection>

      <LegalSection title="5. Data Retention & Security">
        <p>
          Enquiry data is kept up to 24 months; order and export records are
          kept as long as Indian tax and export law requires. We apply
          reasonable technical and organisational safeguards, and access is
          limited to staff who need it.
        </p>
      </LegalSection>

      <LegalSection title="6. Your Rights">
        <p>
          You may ask us to access, correct, or delete your personal data, or
          withdraw consent for marketing at any time by writing to{" "}
          <a className="font-medium text-forest-700 underline" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>.
        </p>
      </LegalSection>

      <LegalSection title="7. Contact">
        <p>
          Privacy questions: {siteConfig.email} · Postal: {siteConfig.address}.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

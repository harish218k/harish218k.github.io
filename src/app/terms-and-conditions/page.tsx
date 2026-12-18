import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms for using this website and subscribing to ${siteConfig.brandName}'s monthly SEO and GEO services.`,
  alternates: { canonical: `${siteConfig.url}/terms-and-conditions${siteConfig.isStatic ? "/" : ""}` },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" updated="18 December 2026">
      <p>
        These Terms &amp; Conditions apply to your use of this website and to SEO and GEO services provided by{" "}
        {siteConfig.brandName}. A separate written proposal or agreement for your project, where provided, takes priority over
        these general terms.
      </p>

      <h2>Services and scope</h2>
      <p>
        Monthly plans include the deliverables listed on the <Link href="/#pricing">pricing section</Link>. The final scope may
        be customized after a website analysis and will be confirmed with you in writing before work begins.
      </p>

      <h2>Fees and billing</h2>
      <ul>
        <li>Plans are billed monthly in advance, in Indian Rupees. Applicable taxes (such as GST) are charged in addition where required.</li>
        <li>Work for a billing month begins once payment for that month is received.</li>
        <li>Prices may be revised with at least 30 days&apos; notice before your next billing cycle.</li>
      </ul>

      <h2>Plan changes and cancellation</h2>
      <ul>
        <li>You may upgrade or downgrade your plan; changes apply from the next billing cycle.</li>
        <li>You may cancel at any time before your next billing date. Fees already paid for a month in progress are non-refundable.</li>
      </ul>

      <h2>No guaranteed results</h2>
      <p>
        Search engines and AI platforms control their own algorithms, and third-party websites decide whether to publish links.
        For this reason, no specific rankings, traffic levels, number of backlinks, AI recommendations or business outcomes are
        guaranteed. I commit to carrying out the agreed work professionally, using white-hat methods, and reporting on it
        transparently.
      </p>

      <h2>Your responsibilities</h2>
      <ul>
        <li>Provide timely access to your website, Google Search Console, GA4 and other tools required for the work.</li>
        <li>Review and approve content or changes where your approval is needed.</li>
        <li>Ensure that information and materials you provide are accurate and that you have the right to use them.</li>
      </ul>

      <h2>Intellectual property</h2>
      <p>
        Content and reports created specifically for you become yours once the related fees are paid. General methods, templates
        and know-how remain mine.
      </p>

      <h2>Confidentiality</h2>
      <p>Any access credentials and business information you share will be kept confidential and used only to deliver the services.</p>

      <h2>Limitation of liability</h2>
      <p>
        To the extent permitted by law, total liability for any claim relating to the services is limited to the fees paid for
        the month in which the claim arose.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India, and courts in Tamil Nadu shall have jurisdiction.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? <Link href="/#contact">Send an enquiry</Link>
        {siteConfig.email ? <> or email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></> : null}.
      </p>
    </LegalPage>
  );
}

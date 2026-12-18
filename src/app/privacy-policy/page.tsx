import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.brandName} collects, uses and protects the information you share through this website.`,
  alternates: { canonical: `${siteConfig.url}/privacy-policy${siteConfig.isStatic ? "/" : ""}` },
};

export default function PrivacyPolicyPage() {
  const contact = siteConfig.email ? (
    <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
  ) : (
    <Link href="/#contact">the contact form</Link>
  );
  return (
    <LegalPage title="Privacy Policy" updated="18 December 2026">
      <p>
        This Privacy Policy explains how {siteConfig.brandName} (&quot;I&quot;, &quot;me&quot;) handles personal information
        collected through this website. I am committed to processing personal data lawfully and fairly, in line with
        India&apos;s Digital Personal Data Protection Act, 2023 and other applicable laws.
      </p>

      <h2>Information I collect</h2>
      <ul>
        <li><strong>Enquiry form details:</strong> your name, business name, email address, WhatsApp number, website URL, business location, selected package and message.</li>
        <li><strong>Technical data:</strong> your IP address and browser user agent, recorded with each enquiry to prevent spam and abuse.</li>
        <li><strong>WhatsApp and email:</strong> if you contact me directly, the information you choose to share in those conversations.</li>
      </ul>

      <h2>How I use your information</h2>
      <ul>
        <li>To respond to your enquiry and prepare a website review or quotation.</li>
        <li>To provide SEO services if you become a client, including reporting and billing.</li>
        <li>To protect this website from spam, fraud and misuse.</li>
      </ul>
      <p>I do not sell, rent or trade your personal information, and I do not send marketing messages without your consent.</p>

      <h2>Cookies and storage</h2>
      <p>
        This website does not use advertising or analytics cookies. It stores a small flag in your browser&apos;s local storage to
        remember that you dismissed the privacy notice. If spam protection (Cloudflare Turnstile) is enabled on the enquiry form,
        Cloudflare may process technical data to verify that submissions come from a real person.
      </p>

      <h2>Service providers</h2>
      <p>
        Enquiries are delivered by email through a trusted email provider, and the website is hosted on a cloud hosting
        platform. These providers process data only to deliver their services. WhatsApp conversations are subject to
        WhatsApp&apos;s own privacy policy.
      </p>

      <h2>Data retention</h2>
      <p>
        Enquiry details are kept only as long as needed to respond and, for clients, for the duration of our engagement and any
        period required by tax or legal obligations.
      </p>

      <h2>Your rights</h2>
      <p>
        You may request access to, correction of, or deletion of your personal data, or withdraw your consent at any time, by
        contacting me via {contact}.
      </p>

      <h2>Changes to this policy</h2>
      <p>This policy may be updated from time to time. The latest version will always be available on this page.</p>

      <h2>Contact</h2>
      <p>For any privacy question or request, please reach out via {contact}.</p>
    </LegalPage>
  );
}

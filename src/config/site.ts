/**
 * Central, configurable site details.
 * Every contact value comes from environment variables so nothing is hard-coded.
 * Empty values are hidden in the UI (no dead links, no fake details).
 */

const clean = (v: string | undefined) => (v ?? "").trim();
const digits = (v: string | undefined) => clean(v).replace(/\D/g, "");

function resolveSiteUrl() {
  const explicit = clean(process.env.NEXT_PUBLIC_SITE_URL);
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = clean(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteConfig = {
  url: resolveSiteUrl(),
  brandName: clean(process.env.NEXT_PUBLIC_BRAND_NAME) || "Dhinesh SEO",
  ownerName: clean(process.env.NEXT_PUBLIC_OWNER_NAME) || "Dhinesh",
  tagline: "SEO & GEO Consultant",
  location: clean(process.env.NEXT_PUBLIC_LOCATION) || "Tamil Nadu, India",
  email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  whatsapp: digits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
  phone: digits(process.env.NEXT_PUBLIC_PHONE),
  basePath: clean(process.env.NEXT_PUBLIC_BASE_PATH).replace(/\/$/, ""),
  /** true when built for a static host such as GitHub Pages */
  isStatic: process.env.NEXT_PUBLIC_STATIC_EXPORT === "true",
  /** Web3Forms access key (public by design) - used for the form on static hosting */
  web3formsKey: clean(process.env.NEXT_PUBLIC_WEB3FORMS_KEY),
  turnstileSiteKey: process.env.NEXT_PUBLIC_STATIC_EXPORT === "true" ? "" : clean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY),
  social: {
    linkedin: clean(process.env.NEXT_PUBLIC_LINKEDIN_URL),
    instagram: clean(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    facebook: clean(process.env.NEXT_PUBLIC_FACEBOOK_URL),
    x: clean(process.env.NEXT_PUBLIC_X_URL),
  },
  /**
   * Google limits FAQ rich results to authoritative government and health sites,
   * so FAQPage markup is off by default. Turn on only if that policy changes.
   */
  enableFaqSchema: false,
  seo: {
    title: "SEO Freelancer in Tamil Nadu | Monthly SEO & GEO Packages in India",
    description:
      "Freelance SEO consultant in Tamil Nadu offering affordable monthly SEO packages, technical SEO and GEO (AI search) optimization for small businesses, manufacturers and exporters across India.",
  },
} as const;

export function whatsappLink(message?: string) {
  if (!siteConfig.whatsapp) return "";
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${siteConfig.whatsapp}${text}`;
}

export function mailtoLink(subject?: string, body?: string) {
  if (!siteConfig.email) return "";
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const q = params.toString().replace(/\+/g, "%20");
  return `mailto:${siteConfig.email}${q ? `?${q}` : ""}`;
}

export const navLinks = [
  { href: "/#home", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#about", label: "About" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
] as const;

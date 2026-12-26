import { siteConfig } from "@/config/site";
import { faqs, plans, services } from "@/data/content";

/** Structured data built only from verified, configured information. */
export function JsonLd() {
  const { url, brandName, ownerName, email, phone, location, social } = siteConfig;
  const sameAs = Object.values(social).filter(Boolean);
  // Canonical homepage URL. Google matches the WebSite url against this when it picks a site name.
  const homeUrl = `${url}/`;
  const host = new URL(url).hostname.toLowerCase();

  const business: Record<string, unknown> = {
    "@type": "ProfessionalService",
    "@id": `${url}/#business`,
    name: brandName,
    url: homeUrl,
    description: siteConfig.seo.description,
    image: `${url}/og-image.png`,
    logo: `${url}/apple-icon.png`,
    priceRange: "₹4,999 - ₹11,999 per month",
    areaServed: [
      { "@type": "State", name: "Tamil Nadu" },
      { "@type": "Country", name: "India" },
    ],
    address: { "@type": "PostalAddress", addressRegion: location.split(",")[0]?.trim() || "Tamil Nadu", addressCountry: "IN" },
    founder: { "@type": "Person", name: ownerName },
    knowsAbout: ["Search engine optimization", "Technical SEO", "AI SEO", "Generative engine optimization", "Answer engine optimization", "Keyword research", "Content SEO"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Monthly SEO packages",
      itemListElement: plans.map((p) => ({
        "@type": "Offer",
        name: p.name,
        description: `Ideal for ${p.idealFor.toLowerCase()} ${p.features.join("; ")}.`,
        url: `${url}/#pricing`,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: p.price,
          priceCurrency: "INR",
          unitText: "MONTH",
          referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
        },
        itemOffered: { "@type": "Service", name: p.name, serviceType: "Search engine optimization" },
      })),
    },
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.summary },
    })),
  };
  if (email) business.email = email;
  if (phone) business.telephone = `+${phone}`;
  if (sameAs.length) business.sameAs = sameAs;

  const graph: Record<string, unknown>[] = [
    business,
    {
      "@type": "WebSite",
      "@id": `${url}/#website`,
      url: homeUrl,
      name: brandName,
      // Fallback site name, so results don't fall back to the host's name ("GitHub").
      alternateName: [host],
      inLanguage: "en-IN",
      publisher: { "@id": `${url}/#business` },
    },
    {
      "@type": "WebPage",
      "@id": `${url}/#webpage`,
      url: homeUrl,
      name: siteConfig.seo.title,
      description: siteConfig.seo.description,
      isPartOf: { "@id": `${url}/#website` },
      about: { "@id": `${url}/#business` },
      inLanguage: "en-IN",
    },
  ];

  if (siteConfig.enableFaqSchema) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }}
    />
  );
}

export type PlanId = "starter" | "growth" | "seo-geo" | "custom";

export const services = [
  {
    id: "on-page-seo",
    title: "On-Page SEO Services",
    icon: "FileText",
    summary: "Make every important page clear to search engines and useful to visitors.",
    points: [
      "Meta title and description optimization",
      "H1/H2 heading optimization",
      "Keyword mapping",
      "Content optimization",
      "Internal linking",
      "Image optimization",
    ],
  },
  {
    id: "technical-seo",
    title: "Technical SEO Services",
    icon: "Wrench",
    summary: "Fix the foundations so Google can crawl, render and index your site properly.",
    points: [
      "Website technical audit",
      "XML sitemap",
      "Robots.txt",
      "Indexing analysis",
      "Canonical issues",
      "Core Web Vitals recommendations",
    ],
  },
  {
    id: "off-page-seo",
    title: "Off-Page SEO Services",
    icon: "Link2",
    summary: "Build relevant authority signals the white-hat way, without spammy shortcuts.",
    points: [
      "Quality backlink strategy",
      "Competitor backlink analysis",
      "Relevant business listings",
      "Guest posting outreach",
      "Authority building",
    ],
  },
  {
    id: "keyword-research",
    title: "Keyword Research",
    icon: "Search",
    summary: "Target the searches your buyers actually make, not just high-volume vanity terms.",
    points: [
      "Search intent analysis",
      "Competitor keyword research",
      "Keyword mapping",
      "Long-tail keywords",
    ],
  },
  {
    id: "geo-aeo",
    title: "GEO Services (AI SEO & AEO)",
    icon: "Sparkles",
    summary: "Generative engine optimization and answer engine optimization that help AI search tools understand and cite your brand.",
    points: [
      "AI search visibility strategy",
      "Answer-focused content optimization",
      "FAQ optimization",
      "Entity and topical authority",
      "Structured data recommendations",
      "Brand mention monitoring",
    ],
  },
  {
    id: "content-seo",
    title: "Content SEO",
    icon: "PenLine",
    summary: "Turn your content into a steady source of qualified, search-driven enquiries.",
    points: [
      "SEO blog optimization",
      "Content gap analysis",
      "Content strategy",
      "On-page content improvements",
    ],
  },
] as const;

export const seoVsGeoRows = [
  {
    label: "Goal",
    seo: "Rank higher in search results and earn clicks to your website.",
    geo: "Be mentioned and cited when AI tools answer your buyers' questions.",
  },
  {
    label: "Where it shows",
    seo: "Google and Bing search results, and Google Maps for local searches.",
    geo: "AI answers such as Google AI Overviews, ChatGPT, Gemini and Perplexity.",
  },
  {
    label: "Main work",
    seo: "Keyword research, on-page SEO, technical SEO, content and relevant links.",
    geo: "Clear answers, FAQs, structured data, consistent business details and topical authority.",
  },
  {
    label: "How it's tracked",
    seo: "Impressions, clicks and rankings in Google Search Console, and visits in GA4.",
    geo: "Brand mentions and citations in AI answers, checked with regular monitoring.",
  },
] as const;

export type Plan = {
  id: Exclude<PlanId, "custom">;
  name: string;
  price: number;
  idealFor: string;
  features: string[];
  cta: string;
  recommended?: boolean;
};

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter SEO",
    price: 4999,
    idealFor: "Small businesses and local businesses.",
    features: [
      "Keyword research (up to 10 keywords)",
      "On-page SEO (up to 5 pages)",
      "Meta title and description optimization",
      "Internal linking recommendations",
      "Basic Google Search Console monitoring",
      "Monthly SEO report",
    ],
    cta: "Choose Starter",
  },
  {
    id: "growth",
    name: "Growth SEO",
    price: 7999,
    idealFor: "Growing businesses.",
    features: [
      "Keyword research (up to 20 keywords)",
      "On-page SEO (up to 10 pages)",
      "Technical SEO checks",
      "Off-page SEO and relevant link outreach",
      "1 SEO blog optimization",
      "Competitor analysis",
      "Google Search Console monitoring",
      "GA4 performance monitoring",
      "Monthly SEO report",
    ],
    cta: "Choose Growth",
    recommended: true,
  },
  {
    id: "seo-geo",
    name: "SEO + GEO Growth",
    price: 11999,
    idealFor: "Businesses wanting visibility in Google and AI-powered search.",
    features: [
      "Everything in Growth SEO",
      "GEO/AEO content optimization",
      "FAQ optimization",
      "Structured data recommendations",
      "AI search visibility monitoring",
      "2 blog optimizations",
      "Advanced competitor analysis",
      "Monthly SEO + GEO performance report",
    ],
    cta: "Choose SEO + GEO",
  },
];

export const planLabels: Record<PlanId, string> = {
  starter: "Starter SEO - ₹4,999/month",
  growth: "Growth SEO - ₹7,999/month",
  "seo-geo": "SEO + GEO Growth - ₹11,999/month",
  custom: "Custom quotation / Not sure yet",
};

/** Comparison table: true = included, false = not included, string = limit. */
export const comparisonRows: { label: string; values: [boolean | string, boolean | string, boolean | string] }[] = [
  { label: "Keywords researched", values: ["Up to 10", "Up to 20", "Up to 20"] },
  { label: "Pages optimized (on-page SEO)", values: ["Up to 5", "Up to 10", "Up to 10"] },
  { label: "Meta title & description optimization", values: [true, true, true] },
  { label: "Internal linking", values: ["Recommendations", true, true] },
  { label: "Technical SEO checks", values: [false, true, true] },
  { label: "Off-page SEO & relevant link outreach", values: [false, true, true] },
  { label: "SEO blog optimizations", values: [false, "1 / month", "2 / month"] },
  { label: "Competitor analysis", values: [false, "Standard", "Advanced"] },
  { label: "Google Search Console monitoring", values: ["Basic", true, true] },
  { label: "GA4 performance monitoring", values: [false, true, true] },
  { label: "GEO / AEO content optimization", values: [false, false, true] },
  { label: "FAQ optimization", values: [false, false, true] },
  { label: "Structured data recommendations", values: [false, false, true] },
  { label: "AI search visibility monitoring", values: [false, false, true] },
  { label: "Monthly report", values: ["SEO", "SEO", "SEO + GEO"] },
];

export const processSteps = [
  {
    title: "Website Analysis",
    text: "A full review of your site's technical health, content, current visibility and conversion paths.",
  },
  {
    title: "Keyword & Competitor Research",
    text: "Finding the searches your buyers use and understanding what top competitors are doing well.",
  },
  {
    title: "SEO Strategy Development",
    text: "A prioritised monthly roadmap built around your goals, budget and quickest opportunities.",
  },
  {
    title: "Implementation & Optimization",
    text: "Hands-on on-page, technical, content and off-page work, executed every month.",
  },
  {
    title: "Monthly Monitoring & Reporting",
    text: "Clear reports on what was done, what changed and what's planned next. No jargon.",
  },
] as const;

export const reasons = [
  { icon: "UserCheck", title: "Individual attention", text: "You work directly with me. Every project gets personal focus, not a rotating account team." },
  { icon: "Wrench", title: "Practical implementation", text: "Real changes on your website every month, not just audits and slide decks." },
  { icon: "ChartLine", title: "Data-driven decisions", text: "Priorities are set using Search Console, GA4 and competitor data, not guesswork." },
  { icon: "ClipboardCheck", title: "Transparent reporting", text: "A clear monthly report showing work completed, results observed and next steps." },
  { icon: "ShieldCheck", title: "White-hat SEO only", text: "Search-guideline-friendly methods that protect your website for the long term." },
  { icon: "Sparkles", title: "SEO + GEO combined", text: "Optimizing for Google and for AI-powered answers together, in one strategy." },
  { icon: "IndianRupee", title: "Affordable monthly plans", text: "Simple monthly subscriptions that suit small and growing businesses." },
] as const;

export const industries = [
  { icon: "Factory", title: "Manufacturing", text: "Reach B2B buyers searching for products, capabilities and suppliers." },
  { icon: "Ship", title: "Coir Manufacturers & Exporters", text: "Get found by importers and distributors searching worldwide." },
  { icon: "Gem", title: "Jewellery Businesses", text: "Attract local shoppers and online buyers for your collections." },
  { icon: "Bed", title: "Mattress Manufacturers", text: "Rank for product, dealer and city-specific mattress searches." },
  { icon: "Stethoscope", title: "Healthcare", text: "Help patients find your clinic or hospital with trustworthy content." },
  { icon: "Building2", title: "Real Estate", text: "Capture buyers searching for projects and properties by location." },
  { icon: "Store", title: "Local Businesses", text: "Local SEO services to win more calls and visits from Google Maps and local search." },
  { icon: "ShoppingCart", title: "E-commerce", text: "Grow organic product and category traffic that converts to sales." },
] as const;

export const faqs = [
  {
    q: "What is included in your monthly SEO package?",
    a: "Each plan includes a fixed set of monthly deliverables such as keyword research, on-page optimization, Search Console monitoring and a monthly report. Higher plans add technical SEO checks, off-page outreach, blog optimization, competitor analysis and GEO/AEO work. The exact deliverables for each plan are listed in the pricing section above.",
  },
  {
    q: "How long does SEO take to show results?",
    a: "SEO is a long-term process. Technical fixes and on-page improvements can start showing early movement within a few weeks, while meaningful growth in rankings and traffic usually takes three to six months or more, depending on your competition, website condition and industry.",
  },
  {
    q: "What is AI SEO, and how does generative engine optimization (GEO) help my business?",
    a: "AI SEO means optimizing your website for AI-powered search as well as traditional results. It covers GEO (Generative Engine Optimization) and the closely related AEO (Answer Engine Optimization), the practice of making your content easy for AI-powered search tools to understand, trust and reference. It focuses on clear answers, strong entity signals, structured data and topical authority, which improves the chance of your brand being mentioned in AI-generated answers alongside traditional search results.",
  },
  {
    q: "Do I need both SEO and GEO?",
    a: "For most businesses, SEO comes first. AI search tools often draw on pages that search engines can already crawl and understand, so good SEO supports GEO. If your buyers also research with AI tools, adding GEO helps your content answer their questions clearly. The Starter and Growth plans cover SEO, and the SEO + GEO Growth plan covers both.",
  },
  {
    q: "Do you work with businesses outside Tamil Nadu?",
    a: "Yes. I'm based in Tamil Nadu, and I offer SEO services to businesses in Chennai, Coimbatore, Madurai and other cities across India. SEO work is done remotely, with updates over WhatsApp, email and calls.",
  },
  {
    q: "Can I change my subscription plan?",
    a: "Yes. You can upgrade or downgrade your plan as your needs change. The change applies from your next monthly billing cycle.",
  },
  {
    q: "Do you provide monthly reports?",
    a: "Yes. Every plan includes a monthly report covering the work completed, keyword and traffic trends from Google Search Console and GA4 (where included), and the plan for the next month.",
  },
  {
    q: "Are backlinks included in the package?",
    a: "Off-page SEO and relevant link outreach are included in the Growth SEO and SEO + GEO Growth plans. I focus on relevant, quality opportunities such as business listings and outreach. Because third-party websites decide whether to publish a link, a specific number of backlinks is not guaranteed.",
  },
  {
    q: "Do you guarantee Google rankings?",
    a: "No. No one can honestly guarantee rankings, because search engines control their own algorithms. What I do commit to is consistent, white-hat work every month, transparent reporting and a strategy focused on improving your visibility and enquiries over time.",
  },
  {
    q: "Is the subscription cancellable?",
    a: "Yes. The subscription is billed monthly and can be cancelled before your next billing cycle. There is no long-term lock-in, although SEO works best with consistent effort over several months.",
  },
  {
    q: "Can I request a custom SEO package?",
    a: "Absolutely. If your website, industry or goals need a different scope, I can prepare a custom quotation after analysing your website. Just choose \"Custom quotation\" in the enquiry form.",
  },
] as const;

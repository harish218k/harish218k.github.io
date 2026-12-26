import Link from "next/link";
import { ArrowRight, ShieldCheck, MapPin, Sparkles } from "lucide-react";
import { PlanLink } from "./PlanLink";
import { HeroVisual } from "./HeroVisual";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-br from-brand-100 via-sky-50 to-violet-100 opacity-70 blur-3xl"
      />
      <div className="container-x relative grid items-center gap-14 pt-14 pb-20 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pt-24 lg:pb-28">
        <div>
          <span className="eyebrow">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> SEO Freelancer · {siteConfig.location}
          </span>
          <h1 id="hero-title" className="mt-5 text-[2.35rem] leading-[1.1] font-extrabold sm:text-5xl lg:text-[3.35rem]">
            {siteConfig.seo.headline.lead}{" "}
            <span className="bg-gradient-to-r from-brand-600 to-violet-500 bg-clip-text text-transparent">{siteConfig.seo.headline.highlight}</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-600 sm:text-lg">
            SEO services to improve your Google visibility and attract qualified traffic. Generative engine optimization (GEO) to get your
            business discovered in AI-powered search. Simple monthly plans from an independent freelancer.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/#pricing" className="btn-primary">
              Explore SEO Plans <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <PlanLink plan="custom" intent="audit" className="btn-ghost">
              Get Free Website Audit
            </PlanLink>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-ink-600">
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-brand-600" aria-hidden="true" /> White-hat methods only
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brand-600" aria-hidden="true" /> Tamil Nadu &amp; all of India
            </li>
            <li className="flex items-center gap-2">
              <ArrowRight className="h-4 w-4 text-brand-600" aria-hidden="true" /> Monthly plans from ₹4,999
            </li>
          </ul>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}

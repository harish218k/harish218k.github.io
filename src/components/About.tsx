import { reasons } from "@/data/content";
import { siteConfig } from "@/config/site";
import { Icon, type IconName } from "./Icon";
import { Reveal } from "./Reveal";
import { PlanLink } from "./PlanLink";
import { ArrowRight } from "lucide-react";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <span className="eyebrow">About</span>
          <h2 id="about-title" className="mt-4 text-3xl font-bold sm:text-4xl">Why choose my SEO and GEO services?</h2>
          <p className="mt-5 text-base leading-relaxed text-ink-600 sm:text-lg">
            {siteConfig.brandName} is the freelance SEO and GEO service run by {siteConfig.ownerName}, an independent consultant based
            in {siteConfig.location}. I help small businesses, manufacturers, exporters and local service providers get found on Google and in AI-powered search.
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink-600">
            As a freelance SEO consultant, I keep things simple: a clear monthly plan, practical work on your website, and honest
            reporting on what&apos;s improving and what needs attention next.
          </p>
          <PlanLink plan="custom" intent="audit" className="btn-primary mt-8">
            Get a Free Website Audit <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </PlanLink>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <li key={r.title} className={i === reasons.length - 1 ? "sm:col-span-2" : ""}>
              <Reveal delay={(i % 2) * 0.06} className="h-full">
                <div className="card flex h-full gap-4 p-5 transition duration-300 hover:border-brand-200 hover:shadow-lift">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                    <Icon name={r.icon as IconName} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold">{r.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-600">{r.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

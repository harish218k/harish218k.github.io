import { FaqList } from "./Faq";
import { SectionHeading } from "./SectionHeading";
import { PlanLink } from "./PlanLink";

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            align="left"
            id="faq-title"
            eyebrow="FAQ"
            title="Frequently asked questions"
            intro="Straight answers about monthly SEO packages, GEO and how working together looks."
          />
          <p className="mt-6 text-sm text-ink-600">
            Have a different question?{" "}
            <PlanLink plan="custom" className="font-semibold text-brand-700 underline-offset-4 hover:underline">
              Ask me directly
            </PlanLink>
            .
          </p>
        </div>
        <FaqList />
      </div>
    </section>
  );
}

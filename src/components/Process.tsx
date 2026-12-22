import { processSteps } from "@/data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="section bg-slate-50/70">
      <div className="container-x">
        <SectionHeading
          id="process-title"
          eyebrow="How it works"
          title="How my SEO and GEO process works"
          intro="A clear, repeatable monthly process, so you always know what's being done and why."
        />
        <ol className="relative mt-16 grid gap-8 lg:grid-cols-5 lg:gap-6">
          {/* desktop connector */}
          <span aria-hidden="true" className="absolute top-6 right-[10%] left-[10%] hidden h-px bg-gradient-to-r from-brand-200 via-brand-400 to-brand-200 lg:block" />
          {/* mobile connector */}
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-6 w-px bg-gradient-to-b from-brand-200 via-brand-400 to-brand-200 lg:hidden" />
          {processSteps.map((s, i) => (
            <li key={s.title} className="relative">
              <Reveal delay={i * 0.08} className="flex gap-5 lg:flex-col lg:items-center lg:text-center">
                <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border-4 border-slate-50 bg-white font-display text-base font-bold text-brand-700 shadow-soft ring-1 ring-brand-200">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="pt-1 lg:pt-5">
                  <h3 className="text-base font-semibold">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

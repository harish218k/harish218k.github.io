import { Check, Minus, Star, MessageSquareText, CalendarSync } from "lucide-react";
import { plans, comparisonRows } from "@/data/content";
import { PlanLink } from "./PlanLink";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const inr = (n: number) => new Intl.NumberFormat("en-IN").format(n);

function Cell({ v }: { v: boolean | string }) {
  if (v === true) return <Check className="mx-auto h-4.5 w-4.5 text-brand-600" aria-label="Included" />;
  if (v === false) return <Minus className="mx-auto h-4 w-4 text-slate-300" aria-label="Not included" />;
  return <span className="text-sm font-medium text-ink-800">{v}</span>;
}

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section relative">
      <div className="container-x">
        <SectionHeading
          id="pricing-title"
          eyebrow="Monthly SEO packages"
          title="Affordable SEO and GEO packages in India"
          intro="Simple, transparent monthly subscriptions for businesses of every size. No long-term lock-in, and every deliverable listed upfront."
        />

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.07} className="h-full">
              <article
                aria-labelledby={`plan-${p.id}`}
                className={`relative flex h-full flex-col rounded-3xl p-7 transition duration-300 hover:-translate-y-1 ${
                  p.recommended
                    ? "border-2 border-brand-500 bg-white shadow-lift lg:-mt-3 lg:pb-10"
                    : "card hover:border-brand-200 hover:shadow-lift"
                }`}
              >
                {p.recommended && (
                  <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-brand-600 px-3.5 py-1 text-xs font-semibold text-white shadow-soft">
                    <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" /> Recommended
                  </span>
                )}
                <h3 id={`plan-${p.id}`} className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-1.5 min-h-10 text-sm text-ink-600">
                  <span className="font-medium text-ink-800">Ideal for:</span> {p.idealFor}
                </p>
                <div className="mt-6 flex items-end gap-1.5">
                  <span className="font-display text-4xl font-extrabold tracking-tight text-ink-950">₹{inr(p.price)}</span>
                  <span className="pb-1.5 text-sm text-ink-500">/ month</span>
                </div>
                <p className="mt-1 text-xs text-ink-500">Billed monthly · GST extra if applicable · Cancel anytime</p>

                <PlanLink
                  plan={p.id}
                  ariaLabel={`${p.cta} - ${p.name} plan enquiry`}
                  className={`mt-6 w-full ${p.recommended ? "btn-accent" : "btn-primary"}`}
                >
                  {p.cta}
                </PlanLink>

                <ul className="mt-7 space-y-3 border-t border-slate-100 pt-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-ink-800">
                      <span className="mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span className={f.startsWith("Everything") ? "font-semibold" : ""}>{f}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Custom quote */}
        <Reveal className="mt-8">
          <div className="card flex flex-col items-start gap-5 bg-gradient-to-r from-white to-brand-50/60 p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-brand-600 ring-1 ring-brand-100">
              <MessageSquareText className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-semibold">Need a different scope? Get a custom quotation.</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-600">
                Every website is different. After a free website analysis, the scope of any plan can be customized to suit your
                pages, industry, competition and goals.
              </p>
            </div>
            <PlanLink plan="custom" className="btn-ghost shrink-0">Request Custom Quote</PlanLink>
          </div>
        </Reveal>

        {/* Comparison */}
        <Reveal className="mt-14">
          <details className="group card overflow-hidden" open>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 [&::-webkit-details-marker]:hidden">
              <span className="flex items-center gap-3">
                <CalendarSync className="h-5 w-5 text-brand-600" aria-hidden="true" />
                <span className="font-display text-lg font-semibold text-ink-950">Compare monthly deliverables</span>
              </span>
              <span className="text-sm font-medium text-brand-700 group-open:hidden">Show</span>
              <span className="hidden text-sm font-medium text-brand-700 group-open:inline">Hide</span>
            </summary>
            <div className="overflow-x-auto border-t border-slate-100">
              <table className="w-full min-w-[640px] text-left">
                <caption className="sr-only">Comparison of monthly SEO plan deliverables</caption>
                <thead>
                  <tr className="bg-slate-50/80">
                    <th scope="col" className="px-6 py-4 text-sm font-semibold text-ink-800">Deliverable</th>
                    {plans.map((p) => (
                      <th key={p.id} scope="col" className="px-4 py-4 text-center text-sm font-semibold text-ink-950">
                        {p.name}
                        <span className="block text-xs font-normal text-ink-500">₹{inr(p.price)}/mo</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {comparisonRows.map((r) => (
                    <tr key={r.label} className="transition hover:bg-slate-50/60">
                      <th scope="row" className="px-6 py-3.5 text-sm font-normal text-ink-600">{r.label}</th>
                      {r.values.map((v, i) => (
                        <td key={i} className={`px-4 py-3.5 text-center ${i === 1 ? "bg-brand-50/40" : ""}`}>
                          <Cell v={v} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </Reveal>

        <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-ink-500">
          SEO results depend on many factors outside anyone&apos;s control. I don&apos;t promise guaranteed rankings, a fixed
          number of backlinks or guaranteed AI recommendations. You get consistent, white-hat work and honest monthly reporting.
        </p>
      </div>
    </section>
  );
}

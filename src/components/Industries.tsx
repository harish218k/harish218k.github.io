import { industries } from "@/data/content";
import { Icon, type IconName } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-title" className="section bg-slate-50/70">
      <div className="container-x">
        <SectionHeading
          id="industries-title"
          eyebrow="Industries"
          title="Industries I serve"
          intro="SEO services for manufacturers, exporters and local businesses, shaped around how your customers actually search."
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind, i) => (
            <li key={ind.title}>
              <Reveal delay={(i % 4) * 0.05} className="h-full">
                <div className="group card relative h-full overflow-hidden p-5 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
                  <div aria-hidden="true" className="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-gradient-to-br from-brand-100 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                  <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-ink-950 text-white">
                    <Icon name={ind.icon as IconName} className="h-5 w-5" />
                  </span>
                  <h3 className="relative mt-4 text-[15px] font-semibold">{ind.title}</h3>
                  <p className="relative mt-1.5 text-sm leading-relaxed text-ink-600">{ind.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

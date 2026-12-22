import { Search, Sparkles } from "lucide-react";
import { seoVsGeoRows } from "@/data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function SeoVsGeo() {
  return (
    <section id="seo-vs-geo" aria-labelledby="seo-vs-geo-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="seo-vs-geo-title"
          eyebrow="SEO vs GEO"
          title="SEO vs GEO: what's the difference?"
          intro="SEO helps your pages rank in search results. GEO (generative engine optimization) helps your business get mentioned and cited in AI-generated answers. They share the same foundations, so they work best together."
        />
        <Reveal className="mt-14">
          <div className="card overflow-hidden">
            <table className="w-full table-fixed text-left">
              <caption className="sr-only">Comparison of SEO and GEO</caption>
              <thead>
                <tr className="bg-slate-50/80">
                  <td className="w-[24%] px-3 py-4 sm:w-1/5 sm:px-6" />
                  <th scope="col" className="px-3 py-4 text-[13px] sm:px-6 sm:text-sm font-semibold text-ink-950">
                    <span className="flex items-center gap-2">
                      <Search className="h-4 w-4 text-brand-600" aria-hidden="true" /> SEO
                    </span>
                  </th>
                  <th scope="col" className="px-3 py-4 text-[13px] sm:px-6 sm:text-sm font-semibold text-ink-950">
                    <span className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-brand-600" aria-hidden="true" /> GEO
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {seoVsGeoRows.map((r) => (
                  <tr key={r.label} className="align-top">
                    <th scope="row" className="px-3 py-4 text-[13px] sm:px-6 sm:text-sm font-semibold text-ink-800">{r.label}</th>
                    <td className="px-3 py-4 text-[13px] sm:px-6 sm:text-sm leading-relaxed text-ink-600">{r.seo}</td>
                    <td className="px-3 py-4 text-[13px] sm:px-6 sm:text-sm leading-relaxed text-ink-600">{r.geo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

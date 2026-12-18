import { Mail, MapPin, MessageCircle, Phone, SearchCheck, CalendarCheck2, FileBarChart2 } from "lucide-react";
import { siteConfig, whatsappLink, mailtoLink } from "@/config/site";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";

const fmtPhone = (d: string) => (d.startsWith("91") && d.length === 12 ? `+91 ${d.slice(2, 7)} ${d.slice(7)}` : `+${d}`);

export function Contact() {
  const wa = whatsappLink("Hi, I'm interested in your SEO services. Can we talk?");
  const mail = mailtoLink("SEO enquiry");
  return (
    <section id="contact" aria-labelledby="contact-title" className="section relative overflow-hidden bg-slate-50/70">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-brand-100/60 blur-3xl" />
      <div className="container-x relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <Reveal>
          <span className="eyebrow">Contact</span>
          <h2 id="contact-title" className="mt-4 text-3xl font-bold sm:text-4xl">Let&apos;s grow your search visibility</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-600 sm:text-lg">
            Share a few details about your business. I&apos;ll review your website and suggest the plan that fits, or a custom
            scope if you need one.
          </p>

          <ul className="mt-8 space-y-4">
            {[
              { icon: SearchCheck, t: "Free website review", d: "A quick look at your site's SEO health before any commitment." },
              { icon: CalendarCheck2, t: "Monthly, no lock-in", d: "Start, upgrade, downgrade or cancel month to month." },
              { icon: FileBarChart2, t: "Clear monthly reports", d: "See exactly what was done and what's next." },
            ].map(({ icon: I, t, d }) => (
              <li key={t} className="flex gap-3.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-brand-600 shadow-soft ring-1 ring-slate-200">
                  <I className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-950">{t}</p>
                  <p className="text-sm text-ink-600">{d}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-9 space-y-3 border-t border-slate-200 pt-8">
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm font-medium text-ink-800 hover:text-brand-700">
                <MessageCircle className="h-4.5 w-4.5 text-emerald-600" aria-hidden="true" /> Chat on WhatsApp
              </a>
            )}
            {mail && (
              <a href={mail} className="flex items-center gap-3 text-sm font-medium text-ink-800 hover:text-brand-700">
                <Mail className="h-4.5 w-4.5 text-brand-600" aria-hidden="true" /> {siteConfig.email}
              </a>
            )}
            {siteConfig.phone && (
              <a href={`tel:+${siteConfig.phone}`} className="flex items-center gap-3 text-sm font-medium text-ink-800 hover:text-brand-700">
                <Phone className="h-4.5 w-4.5 text-brand-600" aria-hidden="true" /> {fmtPhone(siteConfig.phone)}
              </a>
            )}
            <p className="flex items-center gap-3 text-sm font-medium text-ink-800">
              <MapPin className="h-4.5 w-4.5 text-brand-600" aria-hidden="true" /> {siteConfig.location} · Serving clients across India
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <ContactForm
            whatsappNumber={siteConfig.whatsapp}
            email={siteConfig.email}
            turnstileSiteKey={siteConfig.turnstileSiteKey}
            mode={siteConfig.isStatic ? (siteConfig.web3formsKey ? "web3forms" : siteConfig.email ? "formsubmit" : "none") : "api"}
            web3formsKey={siteConfig.web3formsKey}
            brandName={siteConfig.brandName}
          />
        </Reveal>
      </div>
    </section>
  );
}

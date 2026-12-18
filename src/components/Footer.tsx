import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { SocialIcon, socialLabels } from "./SocialIcons";
import { navLinks, siteConfig, whatsappLink, mailtoLink } from "@/config/site";
import { services, plans } from "@/data/content";

export function Footer() {
  const socials = Object.entries(siteConfig.social).filter(([, url]) => url);
  const wa = whatsappLink();
  const mail = mailtoLink();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-950 text-ink-400">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Independent SEO and GEO consultant in {siteConfig.location}, helping small businesses, manufacturers and exporters
            across India grow through search.
          </p>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-2.5">
              {socials.map(([name, url]) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={socialLabels[name]}
                    className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 text-ink-400 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
                  >
                    <SocialIcon name={name} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Footer quick links">
          <h2 className="text-sm font-semibold text-white">Quick links</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className="transition hover:text-white">{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer services">
          <h2 className="text-sm font-semibold text-white">SEO services</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.id}><Link href={`/#${s.id}`} className="transition hover:text-white">{s.title}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer plans">
          <h2 className="text-sm font-semibold text-white">Monthly plans</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {plans.map((p) => (
              <li key={p.id}><Link href={`/?plan=${p.id}#contact`} className="transition hover:text-white">{p.name}</Link></li>
            ))}
            <li><Link href="/?plan=custom#contact" className="transition hover:text-white">Custom quotation</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-white">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {wa && (
              <li>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 transition hover:text-white">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
                </a>
              </li>
            )}
            {mail && (
              <li>
                <a href={mail} className="flex items-center gap-2.5 break-all transition hover:text-white">
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> {siteConfig.email}
                </a>
              </li>
            )}
            {siteConfig.phone && (
              <li>
                <a href={`tel:+${siteConfig.phone}`} className="flex items-center gap-2.5 transition hover:text-white">
                  <Phone className="h-4 w-4" aria-hidden="true" /> +{siteConfig.phone}
                </a>
              </li>
            )}
            <li className="flex items-center gap-2.5"><MapPin className="h-4 w-4" aria-hidden="true" /> {siteConfig.location}</li>
            <li>
              <Link href="/#contact" className="inline-flex items-center gap-1 font-medium text-brand-300 transition hover:text-white">
                Send an enquiry →
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.brandName}. All rights reserved.</p>
          <ul className="flex gap-5">
            <li><Link href="/privacy-policy" className="transition hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms-and-conditions" className="transition hover:text-white">Terms &amp; Conditions</Link></li>
            <li><a href={`${siteConfig.basePath}/sitemap.xml`} className="transition hover:text-white">Sitemap</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { siteConfig } from "@/config/site";

export function LogoMark({ className = "h-8 w-8", idSuffix = "m" }: { className?: string; idSuffix?: string }) {
  const bg = `lg-bg-${idSuffix}`;
  const ac = `lg-ac-${idSuffix}`;
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1e1b4b" />
          <stop offset="1" stopColor="#0b1220" />
        </linearGradient>
        <linearGradient id={ac} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#6d63ee" />
          <stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${bg})`} />
      <rect x="0.5" y="0.5" width="63" height="63" rx="15.5" fill="none" stroke="#fff" strokeOpacity=".12" />
      <rect x="15" y="18" width="8" height="32" rx="3" fill="#fff" />
      <rect x="20" y="31" width="20" height="7" rx="2.5" fill="#fff" />
      <path d="M37 50V24h-5l9-12 9 12h-5v26z" fill={`url(#${ac})`} stroke={`url(#${ac})`} strokeWidth="1" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/#home" className="group inline-flex items-center gap-2.5" aria-label={`${siteConfig.brandName} home`}>
      <LogoMark className="h-9 w-9" idSuffix={light ? "footer" : "header"} />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[15px] font-bold tracking-tight ${light ? "text-white" : "text-ink-950"}`}>
          {siteConfig.brandName}
        </span>
        <span className={`mt-1 text-[11px] font-medium ${light ? "text-ink-400" : "text-ink-500"}`}>{siteConfig.tagline}</span>
      </span>
    </Link>
  );
}

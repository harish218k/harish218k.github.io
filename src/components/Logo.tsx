import Link from "next/link";
import { siteConfig } from "@/config/site";

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6d63ee" />
          <stop offset="1" stopColor="#3e329e" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#lg)" />
      <circle cx="14.5" cy="14.5" r="6" fill="none" stroke="#fff" strokeWidth="2.4" />
      <path d="M19 19l5 5" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M12 16l2-2.5 1.6 1.5 2.4-3" fill="none" stroke="#c7c9ff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/#home" className="group inline-flex items-center gap-2.5" aria-label={`${siteConfig.brandName} home`}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[15px] font-bold tracking-tight ${light ? "text-white" : "text-ink-950"}`}>
          {siteConfig.brandName}
        </span>
        <span className={`mt-1 text-[11px] font-medium ${light ? "text-ink-400" : "text-ink-500"}`}>{siteConfig.tagline}</span>
      </span>
    </Link>
  );
}

"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Search, Sparkles, Globe, CheckCircle2 } from "lucide-react";

/**
 * Decorative, illustrative visual only (aria-hidden). Shows the idea of
 * appearing in both classic search results and AI answers. No real data.
 */
export function HeroVisual() {
  const reduce = useReducedMotion();
  const enter = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const } };
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[520px] select-none">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-brand-200/50 via-transparent to-sky-200/50 blur-2xl" />

      {/* Search results card */}
      <motion.div {...enter(0.1)} className="card relative overflow-hidden p-5">
        <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
          <Search className="h-4 w-4 text-ink-400" />
          <span className="text-sm text-ink-800">coir products manufacturer india</span>
          <span className="ml-0.5 h-4 w-px animate-caret bg-ink-800" />
        </div>

        <div className="mt-4 space-y-3">
          <div className="rounded-xl border border-brand-200 bg-brand-50/60 p-3.5 ring-4 ring-brand-50">
            <div className="flex items-center gap-2 text-[11px] text-ink-500">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-600 text-[9px] font-bold text-white">Y</span>
              yourbusiness.in
              <span className="ml-auto rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-semibold text-white">Your site</span>
            </div>
            <p className="mt-1.5 text-sm font-semibold text-brand-800">Coir Products Manufacturer &amp; Exporter in India</p>
            <p className="mt-1 text-xs leading-relaxed text-ink-600">Clear title, helpful description and fast pages that match search intent.</p>
          </div>
          {[0, 1].map((i) => (
            <div key={i} className="rounded-xl border border-slate-100 p-3.5">
              <div className="h-2 w-24 rounded bg-slate-200" />
              <div className="mt-2.5 h-2.5 w-3/4 rounded bg-slate-200/80" />
              <div className="mt-2 h-2 w-full rounded bg-slate-100" />
            </div>
          ))}
        </div>
      </motion.div>

      {/* AI answer card */}
      <motion.div {...enter(0.35)} className="absolute -right-2 -bottom-10 w-[78%] sm:-right-8">
      <div className="card animate-float p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-ink-800">
          <span className="grid h-6 w-6 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-violet-500 text-white">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          AI answer
        </div>
        <div className="mt-3 space-y-1.5">
          <div className="h-2 w-full rounded bg-slate-100" />
          <div className="h-2 w-11/12 rounded bg-slate-100" />
          <div className="h-2 w-2/3 rounded bg-slate-100" />
        </div>
        <div className="mt-3 flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1.5 text-[11px] text-ink-600">
          <Globe className="h-3.5 w-3.5 text-brand-600" /> Source: <span className="font-medium text-ink-900">yourbusiness.in</span>
        </div>
      </div>
      </motion.div>

      {/* Checklist chip */}
      <motion.div {...enter(0.55)} className="absolute -bottom-6 -left-5 hidden sm:block">
      <div className="card animate-float p-3 [animation-delay:1.5s]">
        <ul className="space-y-1.5 text-[11px] font-medium text-ink-800">
          {["Indexed", "Schema added", "Core Web Vitals"].map((t) => (
            <li key={t} className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> {t}
            </li>
          ))}
        </ul>
      </div>
      </motion.div>
    </div>
  );
}

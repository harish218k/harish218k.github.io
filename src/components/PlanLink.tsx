"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { PlanId } from "@/data/content";
import { selectPlan, type PlanSelection } from "@/lib/plan-events";

/** Link to the enquiry form that pre-selects a plan. Works without JS via ?plan= query. */
export function PlanLink({
  plan, intent = "plan", className, children, ariaLabel,
}: { plan: PlanId; intent?: PlanSelection["intent"]; className?: string; children: ReactNode; ariaLabel?: string }) {
  return (
    <Link
      href={`/?plan=${plan}${intent === "audit" ? "&intent=audit" : ""}#contact`}
      scroll={false}
      aria-label={ariaLabel}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        selectPlan(plan, intent);
        const el = document.getElementById("contact");
        el?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        history.replaceState(null, "", "#contact");
        window.setTimeout(() => document.getElementById("fullName")?.focus({ preventScroll: true }), 600);
      }}
    >
      {children}
    </Link>
  );
}

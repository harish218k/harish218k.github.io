import type { PlanId } from "@/data/content";

export type PlanSelection = { plan: PlanId; intent?: "audit" | "plan" };
export const PLAN_EVENT = "seo:select-plan";

/** Tell the enquiry form which plan / intent the visitor picked. */
export function selectPlan(plan: PlanId, intent: PlanSelection["intent"] = "plan") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<PlanSelection>(PLAN_EVENT, { detail: { plan, intent } }));
}

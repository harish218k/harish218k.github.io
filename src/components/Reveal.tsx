import type { ReactNode } from "react";

/**
 * Scroll reveal using CSS scroll-driven animations (no JavaScript).
 * Content is always visible for crawlers, no-JS visitors and browsers
 * without support; supporting browsers fade it in as it enters the viewport.
 */
export function Reveal({ children, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

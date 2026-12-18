import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow, title, intro, id, align = "center",
}: { eyebrow: string; title: ReactNode; intro?: ReactNode; id?: string; align?: "center" | "left" }) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={id} className="mt-4 text-3xl font-bold sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-ink-600 sm:text-lg">{intro}</p>}
    </Reveal>
  );
}

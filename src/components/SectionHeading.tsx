// SectionHeading: title plus optional intro.
import type { ReactNode } from "react";

export default function SectionHeading({ title, intro, invert = false }: { title: ReactNode; intro?: ReactNode; align?: "left" | "center"; invert?: boolean }) {
  return (
    <div className="max-w-2xl">
      <h2 className={`font-display text-3xl font-bold leading-[1.08] md:text-5xl ${invert ? "text-background" : "text-primary"}`}>{title}</h2>
      {intro && <p className={`mt-4 text-base leading-relaxed md:text-lg ${invert ? "text-background/85" : "text-ink-soft"}`}>{intro}</p>}
    </div>
  );
}

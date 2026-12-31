// ServiceList: what we build, how long it takes and what it usually costs, side by side.
import Link from "next/link";
import { services } from "@/lib/services";

const TERMS: Record<string, [string, string]> = {
  "new-home-construction": ["9 to 14 months", "$650K to $2M+"],
  remodeling: ["6 to 16 weeks", "$45K to $250K+"],
  additions: ["4 to 7 months", "$150K to $500K+"],
  commercial: ["8 to 16 weeks", "$250K to $3M+"],
};

export default function ServiceList() {
  return (
    <ul>
      {services.map((s) => (
        <li key={s.slug} className="border-t-2 border-primary last:border-b-2">
          <Link href={`/services/${s.slug}`} className="group grid gap-x-8 gap-y-3 py-7 md:grid-cols-[1.25fr_1fr_1fr] md:items-baseline md:py-9">
            <span>
              <span className="font-display text-2xl font-bold leading-tight text-primary group-hover:text-rust group-hover:underline md:text-4xl">{s.title}</span>
              <span className="mt-2 block max-w-md text-ink-soft">{s.short}</span>
            </span>
            <span className="text-ink-soft">Usually takes <b className="block text-xl font-semibold text-primary">{TERMS[s.slug][0]}</b></span>
            <span className="text-ink-soft">Usually costs <b className="block text-xl font-semibold text-primary">{TERMS[s.slug][1]}</b></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

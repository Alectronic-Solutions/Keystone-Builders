// Reviews: sample quotes grouped by what homeowners worry about.
import type { Metadata } from "next";
import ParallaxPageHeader from "@/components/ParallaxPageHeader";
import CTASection from "@/components/CTASection";
import { testimonials } from "@/lib/testimonials";
import { basePath, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Client Reviews",
  description:
    "Sample client reviews for Keystone Builders, a fictional contractor.",
  alternates: { canonical: `${site.url}/reviews/` },
};

// Grouped by what people ask us about first, so a reader can skip to their own worry.
const topics = [
  { title: "On the money", names: ["Tom W.", "Priya and Dev S.", "Diane R."] },
  { title: "On the dates", names: ["Marco D.", "James K.", "Sarah and Mark T."] },
  { title: "On the crew", names: ["Kelly B.", "Rob and Lisa N."] },
  { title: "On the work", names: ["The Halloran Family", "Angela M."] },
];

export default function ReviewsPage() {
  return (
    <>
      <ParallaxPageHeader
        title="Sample reviews"
        intro="Sample reviews written for this demo. Keystone Builders is a fictional company, so these are not real clients."
        image={`${basePath}/images/whole-home-living-after.jpg`}
        imageAlt="Finished living room from a whole-home renovation"
      />

      <div className="bg-background">
        <div className="mx-auto max-w-content px-4 py-16 md:py-24">
          {topics.map((topic) => (
            <section key={topic.title} className="grid gap-x-14 gap-y-8 border-t-2 border-primary py-12 first:pt-10 md:py-16 lg:grid-cols-[1fr_2fr]">
              <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">{topic.title}</h2>
              <ul className="space-y-12">
                {topic.names.map((name, i) => {
                  const t = testimonials.find((x) => x.name === name)!;
                  return (
                    <li key={name}>
                      <figure>
                        <blockquote className={i === 0 ? "font-display text-2xl font-semibold leading-snug text-primary md:text-3xl" : "max-w-[60ch] text-lg leading-relaxed text-ink"}>
                          &ldquo;{t.quote}&rdquo;
                        </blockquote>
                        <figcaption className="mt-4 text-ink-soft">
                          <span className="font-semibold text-primary">{t.name}</span>{t.name.endsWith(".") ? "" : "."} Sample quote, {t.project.toLowerCase()} in {t.location}.
                        </figcaption>
                      </figure>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <CTASection
        title="Ask us the hard questions"
        intro="Start with a free site visit and a written estimate. No pressure, no obligation."
      />
    </>
  );
}

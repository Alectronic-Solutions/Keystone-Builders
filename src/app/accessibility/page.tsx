// Accessibility statement: what the site supports and who to tell when it fails someone.
import type { Metadata } from "next";
import ParallaxPageHeader from "@/components/ParallaxPageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accessibility",
  description: `How the ${site.name} website works with keyboards, screen readers and zoom, and who to tell when it does not.`,
  alternates: {
    canonical: `${site.url}/accessibility/`,
  },
};

const sections = [
  {
    title: "What we aim for",
    body: `Anyone should be able to see our work and ask for an estimate on this website. We build it to the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. We check it with automated tools, by keyboard alone and in high contrast mode. People who use a screen reader every day have not tested it yet.`,
  },
  {
    title: "How the site works",
    body: `Every page can be used with a keyboard alone. Text keeps strong contrast and can be enlarged to 200 percent. Pictures that carry information are described in words, and form errors are written out next to the field. If your device is set to reduce motion, the photos at the top of the page hold still.`,
  },
  {
    title: "What still falls short",
    body: `The photo of the house going up changes as you scroll. The stage, the month and the amount paid are also written as text. The chat assistant writes its own answers and can get things wrong. Everything it knows is also on the pages, so you never need it.`,
  },
  {
    title: "When we come to you",
    body: `Tell us if you need a clear path through the house, quiet hours or dust kept away from a room. We write it into the plan before work starts.`,
  },
  {
    title: "Tell us",
    body: `If something on this site gets in your way, email ${site.email} or call ${site.phoneDisplay}. Tell us the page and what you were trying to do, and we will give you the same information another way while we fix it.`,
  },
];

export default function AccessibilityPage() {
  return (
    <>
      <ParallaxPageHeader
        title="Accessibility"
        intro="How this site works for everyone, and who to tell when it does not."
      />

      <div className="bg-background">
        <div className="mx-auto max-w-2xl px-4 py-16 md:py-24">
          <div className="space-y-10">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="font-display text-xl font-bold text-primary">
                  {section.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-soft">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-lg border border-primary/10 bg-white p-6">
            <p className="text-sm text-ink-soft">
              This is a demo website built by{" "}
              <span className="font-semibold text-primary">Alectronic Solutions</span>{" "}
              to showcase contractor web design. The business information, license numbers,
              phone numbers, and email addresses on this site are fictional and used for
              demonstration purposes only. No real data is collected or stored.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

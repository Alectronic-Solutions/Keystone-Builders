// Reviews: every client testimonial in one place, with headline proof points.
import type { Metadata } from "next";
import ParallaxPageHeader from "@/components/ParallaxPageHeader";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import { TestimonialCard } from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import { testimonials } from "@/lib/testimonials";
import { basePath, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Client Reviews",
  description:
    "Sample client reviews for Keystone Builders, a fictional contractor.",
  alternates: { canonical: `${site.url}/reviews/` },
};

export default function ReviewsPage() {
  return (
    <>
      <ParallaxPageHeader
        title="In our clients' words"
        intro="Sample reviews written for this demo. Keystone Builders is a fictional company, so these are not real clients."
        image={`${basePath}/images/home-exterior-minimal.jpg`}
        imageAlt="Finished modern home on a landscaped lot"
      />

      <Section tone="linen">
        <ul className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.name} delay={(i % 2) * 0.08}>
              <TestimonialCard testimonial={t} tone="white" />
            </Reveal>
          ))}
        </ul>
      </Section>

      <CTASection
        title="Become our next review"
        intro="Start with a free site visit and a written estimate. No pressure, no obligation."
      />
    </>
  );
}

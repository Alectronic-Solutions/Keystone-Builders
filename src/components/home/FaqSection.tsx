// FaqSection: common contractor questions answered, also generates FAQPage schema.
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import FaqList from "@/components/FaqList";
import Button from "@/components/Button";
import { homeFaqs, faqSchema } from "@/lib/faqs";

export default function FaqSection() {
  return (
    <Section tone="white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(homeFaqs)) }} />
      <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div>
          <SectionHeading title="Asked at every first visit" />
          <Button href="/faq" variant="outline" className="mt-8">All questions</Button>
        </div>
        <FaqList faqs={homeFaqs} />
      </div>
    </Section>
  );
}

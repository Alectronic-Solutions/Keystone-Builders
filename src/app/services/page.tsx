// Services page: overview of each service, linking to its detail page.
import type { Metadata } from "next";
import Image from "next/image";
import { basePath, site } from "@/lib/site";
import ParallaxPageHeader from "@/components/ParallaxPageHeader";
import Link from "next/link";
import ServiceList from "@/components/ServiceList";
import CTASection from "@/components/CTASection";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "New home construction, remodeling, additions, and commercial construction across the Alder Bluff area.",
  alternates: {
    canonical: `${site.url}/services/`,
  },
};

export default function ServicesPage() {
  return (
    <>
      <ParallaxPageHeader
        title="One team for the whole build"
        intro="From a single bathroom to a ground-up commercial space, we handle design, permitting, and construction under one roof."
        image={`${basePath}/images/framing-two-story.jpg`}
        imageAlt="Keystone Builders crew framing a two-story custom home"
      />

      <section className="bg-white">
        <div className="mx-auto max-w-content px-4 py-16 md:py-24">
          <ServiceList />
        </div>
      </section>
      <section className="bg-background">
        <div className="mx-auto grid max-w-content gap-x-14 gap-y-14 px-4 py-16 md:grid-cols-2 md:py-24">
          {services.map((service, i) => (
            <div key={service.slug} id={service.slug} className={`scroll-mt-28 ${i % 2 ? "md:mt-24" : ""}`}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={service.image} alt={service.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <h2 className="mt-6 font-display text-3xl font-bold text-primary">{service.title}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft md:text-lg">{service.description}</p>
              <Link href={`/services/${service.slug}`} className="mt-4 inline-block font-semibold text-rust underline underline-offset-4">See how {service.title.toLowerCase()} works</Link>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}

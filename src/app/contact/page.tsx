// Contact page: estimate request form, contact details, and a Pittsburgh service area map.
import type { Metadata } from "next";
import Link from "next/link";
import { basePath } from "@/lib/site";
import ParallaxPageHeader from "@/components/ParallaxPageHeader";
import EstimateForm from "@/components/EstimateForm";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a free estimate from Keystone Builders, serving Greater Pittsburgh.",
  alternates: {
    canonical: `${site.url}/contact/`,
  },
};

const contactDetails = [
  {
    label: "Phone",
    value: (
      <a href={site.phoneHref} className="inline-flex min-h-11 items-center text-ink-soft transition-colors hover:text-primary">
        {site.phoneDisplay}
      </a>
    ),
  },
  {
    label: "Email",
    value: (
      <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center break-all text-ink-soft transition-colors hover:text-primary">
        {site.email}
      </a>
    ),
  },
  {
    label: "Service area",
    value: (
      <span className="text-ink-soft">
        {site.serviceArea} and Allegheny County.{" "}
        <Link href="/areas" className="font-semibold text-rust underline underline-offset-2 hover:text-primary">
          See all areas
        </Link>
      </span>
    ),
  },
  {
    label: "License",
    value: <span className="text-ink-soft">{site.license}</span>,
  },
];

export default function ContactPage() {
  return (
    <>
      <ParallaxPageHeader
        title="Request your free estimate"
        intro="Tell us about your project and we will follow up to schedule a site visit. Most estimates go out within a few business days."
        image={`${basePath}/images/foundation-crew.jpg`}
        imageAlt="Keystone Builders crew setting foundations on a Pittsburgh job site"
      />

      <div className="bg-background">
        <div className="mx-auto max-w-content px-4 py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            {/* Form. */}
            <Reveal className="bg-white p-6 md:p-10">
              <h2 className="font-display text-2xl font-bold text-primary">Project details</h2>
              <p className="mt-2 text-base text-ink-soft">
                The more you share, the more accurate your estimate will be.
              </p>
              <div className="mt-6">
                <EstimateForm />
              </div>
            </Reveal>

            {/* Sidebar. */}
            <Reveal delay={0.1}>
              <div className="space-y-8">
                <div>
                  <h2 className="font-display text-2xl font-bold text-primary">Talk to a builder</h2>
                  <p className="mt-4 text-base leading-relaxed text-ink-soft">
                    Prefer to talk it through? Give us a call and we will point you in the right direction.
                  </p>
                </div>

                <ul className="space-y-4 text-base">
                  {contactDetails.map(({ label, value }) => (
                    <li key={label}>
                      <p className="font-semibold text-primary">{label}</p>
                      {value}
                    </li>
                  ))}
                </ul>

              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </>
  );
}

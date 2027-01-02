"use client";

// Footer: brand, nav, contact, credentials, and bottom bar with back-to-top.
import Link from "next/link";
import Logo from "@/components/Logo";
import { site } from "@/lib/site";


const columns = [
  {
    title: "Services",
    links: [
      { label: "New Home Construction", href: "/services/new-home-construction" },
      { label: "Remodeling and Renovations", href: "/services/remodeling" },
      { label: "Additions", href: "/services/additions" },
      { label: "Commercial Construction", href: "/services/commercial" },
      { label: "All Services", href: "/services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Keystone", href: "/about" },
      { label: "Our Process", href: "/process" },
      { label: "Project Portfolio", href: "/projects" },
      { label: "Before and After", href: "/before-after" },
      { label: "Sample Reviews", href: "/reviews" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Areas We Serve", href: "/areas" },
      { label: "Financing", href: "/financing" },
      { label: "Warranty", href: "/warranty" },
      { label: "FAQ", href: "/faq" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
];

const credentials = [
  "Licensed General Contractor",
  site.license,
  "General Liability and Workers Comp",
  `${site.warranty.charAt(0).toUpperCase() + site.warranty.slice(1)} workmanship warranty`,
];

const headingClass = "text-sm font-semibold text-accent";
const linkClass = "inline-flex min-h-9 items-center text-base text-background/85 transition-colors hover:text-background";

export default function Footer() {
  return (
    <footer className="bg-primary text-background">
      {/* Main footer grid: brand and contact, then three link columns. Centered on
          phones, left aligned from md up. */}
      <div className="mx-auto grid max-w-content grid-cols-2 gap-x-6 gap-y-10 px-4 pb-10 pt-14 md:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        {/* Brand and contact column. */}
        <div className="col-span-2 space-y-5 md:col-span-3 lg:col-span-1">
          <Logo dark />
          <p className="max-w-xs text-base leading-relaxed text-background/85 ">
            Serving {site.serviceArea} since {site.foundedYear}. 
          </p>
          <ul className="space-y-1 text-base">
            <li>
              <a href={site.phoneHref} className="inline-flex min-h-9 items-center font-semibold text-background transition-colors hover:text-accent">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
            </li>
            <li className="pt-1 text-sm text-background/85">
              Office hours: Monday to Friday, 7am to 5pm
            </li>
          </ul>
        </div>

        {/* Link columns. */}
        {/* The third column spans both phone columns so it sits centered on its own row. */}
        {columns.map((col, i) => (
          <nav
            key={col.title}
            aria-label={`Footer ${col.title.toLowerCase()}`}
            className={i === columns.length - 1 ? "col-span-2 md:col-span-1" : ""}
          >
            <h2 className={headingClass}>{col.title}</h2>
            <ul className="mt-4 space-y-1">
              {col.links.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Credentials row, keeps the license number visible on every page. */}
      <div className="border-t border-background/10">
        <ul className="mx-auto flex max-w-content flex-wrap items-center gap-x-6 gap-y-2 px-4 py-5 text-sm text-background/85 md:justify-start">
          {credentials.map((c) => (
            <li key={c} className="flex items-center gap-2">
              {c}
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom bar. */}
      <div className="border-t border-background/10">
        <div className="mx-auto flex max-w-content flex-col items-start justify-between gap-3 px-4 pb-6 pt-4 text-sm text-background/85 sm:flex-row sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>

          <p>
            Site by{" "}
            <a
              href="https://alectronicsolutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline transition-colors hover:text-accent"
            >
              Alectronic Solutions
            </a>
          </p>

          <button type="button" data-ask className="min-h-11 text-background/85 transition-colors hover:text-background">
            Ask a question
          </button>

          {/* Back to top. */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex min-h-11 items-center gap-1.5 text-background/85 transition-colors hover:text-background"
          >
            <span>Back to top</span>
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 15l-6-6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}

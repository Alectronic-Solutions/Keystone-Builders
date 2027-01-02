"use client";

// CareersForm: job application form. Sample site, so it ends in the thank-you window and nothing is sent.
import { sayThanks } from "@/components/ThankYou";

const inputBase =
  "min-h-12 w-full rounded-md border border-primary/60 bg-white px-4 text-base text-ink outline-none transition-colors placeholder:text-ink-soft focus:border-accent focus:ring-2 focus:ring-accent/30";

const labelBase = "mb-1.5 block text-sm font-semibold text-primary";

function Required() {
  return (
    <>
      <span aria-hidden="true" className="text-rust">{" "}*</span>
      <span className="sr-only"> required</span>
    </>
  );
}

export default function CareersForm({ positions }: { positions: string[] }) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sayThanks(e.currentTarget);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <p className="text-sm text-ink-soft">
        <span aria-hidden="true" className="text-rust">*</span> Required
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="job-name" className={labelBase}>Full name<Required /></label>
          <input id="job-name" name="name" type="text" required autoComplete="name" className={inputBase} placeholder="Jane Smith" />
        </div>
        <div>
          <label htmlFor="job-phone" className={labelBase}>Phone<Required /></label>
          <input id="job-phone" name="phone" type="tel" required autoComplete="tel" className={inputBase} placeholder="(209) 555-0123" />
        </div>
      </div>

      <div>
        <label htmlFor="job-email" className={labelBase}>Email<Required /></label>
        <input id="job-email" name="email" type="email" required autoComplete="email" className={inputBase} placeholder="jane@example.com" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="job-position" className={labelBase}>Position<Required /></label>
          <select id="job-position" name="position" required className={inputBase} defaultValue="">
            <option value="" disabled>Select a position</option>
            {positions.map((p) => (
              <option key={p}>{p}</option>
            ))}
            <option>General application</option>
          </select>
        </div>
        <div>
          <label htmlFor="job-years" className={labelBase}>Years in the trades<Required /></label>
          <select id="job-years" name="experience" required className={inputBase} defaultValue="">
            <option value="" disabled>Select a range</option>
            <option>Less than 2 years</option>
            <option>2 to 5 years</option>
            <option>5 to 10 years</option>
            <option>10+ years</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="job-about" className={labelBase}>
          Tell us about your experience <span className="font-normal text-ink-soft">(optional)</span>
        </label>
        <textarea id="job-about" name="about" rows={4} className={`${inputBase} resize-none py-3`}
          placeholder="Recent projects, certifications, and the kind of work you enjoy most." />
      </div>

      <button
        type="submit"
        className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-accent px-6 text-base font-semibold text-primary sm:w-auto"
      >
        <span className="relative z-[1]">Submit application</span>
      </button>
    </form>
  );
}

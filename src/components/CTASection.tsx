// CTASection: closing call to action, standing on a wall that is still going up.
import Button from "@/components/Button";
import BrickWall from "@/components/BrickWall";
import { site } from "@/lib/site";

export default function CTASection({
  title = "Tell us what you want to build",
  intro = "We visit, measure and send a written, itemized estimate. It's free, and you can hold it up against anyone else's.",
}: { title?: string; intro?: string }) {
  return (
    <section className="overflow-hidden bg-rust text-white">
      <div className="mx-auto grid max-w-content gap-8 px-4 py-16 md:grid-cols-[1.5fr_1fr] md:items-end md:py-24">
        <div>
          <h2 className="max-w-2xl font-display text-4xl font-bold leading-[1.04] text-white md:text-6xl">{title}</h2>
          <p className="mt-5 max-w-xl text-lg text-white/90">{intro}</p>
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <Button href="/contact" variant="accent">Get a written estimate</Button>
          <a href={site.phoneHref} className="text-lg font-semibold text-white underline underline-offset-4">Or call {site.phoneDisplay}</a>
        </div>
      </div>
      <BrickWall />
    </section>
  );
}

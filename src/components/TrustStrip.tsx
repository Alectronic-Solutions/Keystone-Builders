// TrustStrip: slim bar at the very top of every page. Fixed at 32px; Navbar slides over exactly that height.
import { site } from "@/lib/site";

export default function TrustStrip() {
  return (
    <div role="region" aria-label="Phone and license" className="relative z-40 bg-primary text-white">
      <div className="mx-auto flex h-8 max-w-content items-center justify-between gap-4 px-4 text-sm">
        <a href={site.phoneHref} className="font-semibold">{site.phoneDisplay}</a>
        <p className="hidden text-white/85 sm:block">Building in {site.serviceArea} since {site.foundedYear}</p>
        <p className="text-white/85">{site.license}</p>
      </div>
    </div>
  );
}

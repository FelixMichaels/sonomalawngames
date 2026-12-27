import Link from "next/link";
import { formatUsd, pricing } from "@/config/pricing";

export function PlayRentalCta() {
  const singlePickup = formatUsd(pricing.packages.single.pickup);
  const bundlePickup = formatUsd(pricing.packages.bundle.pickup);

  return (
    <aside className="mt-10 rounded-3xl bg-forest px-5 py-7 text-linen sm:px-7">
      <p className="text-sm uppercase tracking-[0.18em] text-oak">
        Sonoma Lawn Games
      </p>
      <h2 className="mt-2 font-serif text-2xl leading-snug sm:text-3xl">
        Hosting a winery wedding, birthday, or park party in Sonoma County?
      </h2>
      <p className="mt-3 leading-7 text-linen/85">
        Book our handcrafted yard games: {singlePickup} pickup or{" "}
        {bundlePickup} 3-game bundle.
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/packages"
          className="rounded-full bg-oak px-5 py-3 text-center text-sm font-semibold text-cream"
        >
          See packages
        </Link>
        <Link
          href="/#inquiry"
          className="rounded-full border border-linen/40 px-5 py-3 text-center text-sm font-semibold text-linen"
        >
          Request a date
        </Link>
      </div>
    </aside>
  );
}

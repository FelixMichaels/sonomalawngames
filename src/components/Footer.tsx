import Link from "next/link";
import { pricing } from "@/config/pricing";
import { site } from "@/config/site";
import { towns } from "@/config/towns";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-forest text-linen">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl">{site.name}</p>
          <p className="mt-3 max-w-sm text-sm text-linen/80">{site.tagline}</p>
          <p className="mt-4 text-sm text-linen/80">{pricing.pickupSummary}</p>
          <p className="mt-3 text-sm">
            <a href={`mailto:${site.email}`} className="hover:text-oak">
              {site.email}
            </a>
          </p>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-oak">
            Service area
          </p>
          <ul className="mt-3 grid gap-2 text-sm">
            {towns.map((town) => (
              <li key={town.slug}>
                <Link href={`/${town.slug}`} className="hover:text-oak">
                  {town.name}
                </Link>
              </li>
            ))}
            <li>Rohnert Park</li>
          </ul>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-oak">Visit</p>
          <ul className="mt-3 grid gap-2 text-sm">
            <li>
              <Link href="/packages" className="hover:text-oak">
                Packages and pricing
              </Link>
            </li>
            <li>
              <Link href="/games" className="hover:text-oak">
                The six games
              </Link>
            </li>
            <li>
              <Link href="/play" className="hover:text-oak">
                Game Rules
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-oak">
                FAQ and rental policy
              </Link>
            </li>
          </ul>
          <p className="mt-4 text-sm text-linen/80">
            Single games are pickup only. Bundle delivery is available within{" "}
            {pricing.deliveryRadiusMiles} miles of {pricing.deliveryOrigin}.
          </p>
        </div>
      </div>
    </footer>
  );
}

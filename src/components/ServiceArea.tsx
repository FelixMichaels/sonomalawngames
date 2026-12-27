import Image from "next/image";
import Link from "next/link";
import { PinIcon } from "@/components/Icons";
import { pricing } from "@/config/pricing";
import { towns } from "@/config/towns";

export function ServiceArea() {
  return (
    <section id="service-area" className="service-area">
      <div className="wrap columns">
        <div className="service-intro">
          <h2 className="section-heading">Based in Santa Rosa</h2>
          <p className="lead">
            Choose your town for local rental details. Hosting in Rohnert Park or elsewhere
            in Sonoma County? Send your venue or ZIP and we’ll check delivery.
          </p>
          <p className="radius-note">
            <PinIcon /> Bundle delivery within {pricing.deliveryRadiusMiles} miles of {pricing.deliveryOrigin}
          </p>
        </div>
        <nav aria-label="Service towns" className="towns">
          {towns.map((town) => (
            <Link key={town.slug} href={`/${town.slug}`} className="town-link">
              {town.name}
            </Link>
          ))}
        </nav>
      </div>
      <Image
        src="/images/sonoma.jpg"
        alt=""
        className="county-print"
        width={2172}
        height={724}
        sizes="100vw"
      />
    </section>
  );
}

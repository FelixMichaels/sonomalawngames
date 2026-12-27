import Link from "next/link";
import { Brand } from "@/components/Brand";
import { CalendarIcon } from "@/components/Icons";
import { QuoteLink } from "@/components/QuoteLink";
import { site } from "@/config/site";
import { towns } from "@/config/towns";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-inquiry" id="inquiry">
          <h2>Have a weekend in mind?</h2>
          <QuoteLink className="button sun">
            <CalendarIcon /> Check availability
          </QuoteLink>
        </div>
        <div className="columns footer-body">
          <div className="footer-brand">
            <Brand />
            <p>Santa Rosa, California</p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <nav aria-label="Footer">
            <h3>Rentals</h3>
            <Link href="/games">Our games</Link>
            <Link href="/packages">Packages & pricing</Link>
            <Link href="/faq">FAQ & rental policy</Link>
            <Link href="/play">Rules & scorekeeping</Link>
          </nav>
          <nav aria-label="Local rentals" className="footer-towns">
            <h3>Service area</h3>
            {towns.map((town) => (
              <Link key={town.slug} href={`/${town.slug}`}>{town.name}</Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

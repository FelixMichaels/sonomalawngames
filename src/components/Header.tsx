"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/config/site";
import { QuoteButton } from "@/components/QuoteProvider";

const links = [
  { href: "/packages", label: "Packages" },
  { href: "/games", label: "Games" },
  { href: "/#service-area", label: "Service Area" },
  { href: "/faq", label: "FAQ" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-linen/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="font-serif text-xl text-forest sm:text-2xl">
          {site.name}
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-forest md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-oak">
              {link.label}
            </Link>
          ))}
          <QuoteButton className="rounded-full bg-forest px-4 py-2 font-semibold text-linen hover:bg-forest-soft">
            Request a date
          </QuoteButton>
        </nav>
        <button
          type="button"
          className="rounded-full border border-line px-3 py-1.5 text-sm text-forest md:hidden"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
      </div>
      {open ? (
        <div className="border-t border-line px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-forest">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <QuoteButton className="rounded-full bg-forest px-4 py-2 text-left font-semibold text-linen">
              Request a date
            </QuoteButton>
          </div>
        </div>
      ) : null}
    </header>
  );
}

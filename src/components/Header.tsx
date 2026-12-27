"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Brand } from "@/components/Brand";
import { QuoteLink } from "@/components/QuoteLink";
import { CalendarIcon, MenuIcon } from "@/components/Icons";

const links = [
  { href: "/games", label: "Our Games" },
  { href: "/packages", label: "Packages" },
  { href: "/#service-area", label: "Service Area" },
  { href: "/faq", label: "FAQ" },
  { href: "/play", label: "How to Play" },
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function onEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menu.current?.focus();
      }
    }
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onEscape);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("keydown", onEscape);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header}>
      <div
        className="wrap header-bar"
        onClick={(event) => {
          if ((event.target as Element).closest("a")) setOpen(false);
        }}
      >
        <Brand />
        <nav aria-label="Main" className="primary-links">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        {path === "/availability" ? (
          <div className="header-availability">
            <Link href="/packages" className="button header-quote">View packages</Link>
            <div id="rental-summary" />
          </div>
        ) : (
          <QuoteLink className="button header-quote">
            <CalendarIcon />
            <span className="desktop-label">Check availability</span>
            <span className="mobile-label">Check dates</span>
          </QuoteLink>
        )}
        <button
          ref={menu}
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          <MenuIcon open={open} />
        </button>
      </div>
      {open && (
        <nav className="mobile-links" id="mobile-navigation" aria-label="Mobile">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

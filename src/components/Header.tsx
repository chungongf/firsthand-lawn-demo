"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-turf text-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 lg:px-6">
        <Link href="/" className="min-w-0">
          <p className="font-heading text-lg font-semibold leading-tight tracking-tight sm:text-xl">
            Firsthand Lawn
          </p>
          <p className="truncate text-xs text-white/80">and Landscape, LLC · Orlando</p>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-3 py-2 text-sm font-medium transition ${
                isActive(pathname, link.href)
                  ? "bg-white/15 text-white"
                  : "text-white/90 hover:bg-white/10"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PHONE_TEL}
            className="inline-flex min-h-11 items-center rounded-full bg-leaf px-3 text-sm font-semibold text-charcoal hover:bg-leaf-dark hover:text-white md:px-4"
          >
            <span className="md:hidden">Call</span>
            <span className="hidden md:inline">{PHONE_DISPLAY}</span>
          </a>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/25 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden className="text-xl leading-none">
              {open ? "×" : "☰"}
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-white/10 bg-turf-dark px-4 py-3 xl:hidden"
          aria-label="Mobile"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`min-h-11 rounded-xl px-3 py-3 text-base font-medium ${
                  isActive(pathname, link.href) ? "bg-white/15" : "hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={PHONE_TEL}
              className="mt-2 inline-flex min-h-11 items-center justify-center rounded-xl bg-leaf px-4 font-semibold text-charcoal"
            >
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

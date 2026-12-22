import Link from "next/link";
import {
  ADDRESS_LINE,
  BUSINESS_NAME,
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_TEL,
  RATING_BADGE,
} from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3 lg:px-6">
        <div>
          <p className="font-heading text-xl font-semibold">{BUSINESS_NAME}</p>
          <p className="mt-2 text-sm text-white/75">
            Orlando lawn care and landscaping demonstration concept.
          </p>
          <p className="mt-4 inline-flex rounded-full bg-leaf/20 px-3 py-1 text-sm font-semibold text-leaf">
            {RATING_BADGE}
          </p>
        </div>
        <div>
          <p className="font-heading text-sm font-semibold uppercase tracking-wide text-leaf">
            Visit & Call
          </p>
          <p className="mt-3 text-sm leading-6 text-white/85">{ADDRESS_LINE}</p>
          <a href={PHONE_TEL} className="mt-2 inline-flex min-h-11 items-center text-lg font-semibold text-white">
            {PHONE_DISPLAY}
          </a>
        </div>
        <div>
          <p className="font-heading text-sm font-semibold uppercase tracking-wide text-leaf">
            Pages
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-11 items-center text-white/85 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-6 text-sm leading-6 text-white/75 lg:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="font-semibold text-white">Demonstration disclaimer</p>
          <p className="mt-2">
            This is an independent website demonstration concept prepared for demonstration
            purposes only. It is not affiliated with or endorsed by Firsthand Lawn and
            Landscape, LLC. Any sample hours or illustrative showcase visuals are placeholders
            to be confirmed with the business. Real visitors should call {PHONE_DISPLAY} for
            current services, scheduling, and availability.
          </p>
        </div>
      </div>
    </footer>
  );
}

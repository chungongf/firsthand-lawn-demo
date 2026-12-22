import Link from "next/link";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-turf/15 bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(30,36,30,0.12)] backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
        <a
          href={PHONE_TEL}
          className="inline-flex min-h-12 items-center justify-center rounded-xl bg-turf px-3 text-sm font-semibold text-white"
        >
          Call {PHONE_DISPLAY}
        </a>
        <Link
          href="/quote/"
          className="inline-flex min-h-12 items-center justify-center rounded-xl bg-leaf px-3 text-sm font-semibold text-charcoal"
        >
          Free Quote
        </Link>
      </div>
    </div>
  );
}

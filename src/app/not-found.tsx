import Link from "next/link";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="px-4 py-20 text-center">
      <h1 className="font-heading text-4xl font-semibold">Page not found</h1>
      <p className="mx-auto mt-4 max-w-xl text-muted">
        This demonstration page is unavailable. Return home or call {PHONE_DISPLAY}.
      </p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link href="/" className="inline-flex min-h-12 items-center rounded-full bg-turf px-6 font-semibold text-white">
          Back to home
        </Link>
        <a href={PHONE_TEL} className="inline-flex min-h-12 items-center rounded-full bg-leaf px-6 font-semibold text-charcoal">
          Call {PHONE_DISPLAY}
        </a>
      </div>
    </section>
  );
}

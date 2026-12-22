import Link from "next/link";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export function CtaBand({
  title = "Ready for a cleaner, sharper Orlando lawn?",
  body = "Share a few property details in this demonstration quote form, or call the verified business number to speak with the team directly.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-turf px-4 py-14 text-white lg:px-6">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-semibold tracking-tight">{title}</h2>
          <p className="mt-3 text-white/85">{body}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/quote/"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-leaf px-6 font-semibold text-charcoal"
          >
            Get Your Free Lawn Quote
          </Link>
          <a
            href={PHONE_TEL}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-6 font-semibold"
          >
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}

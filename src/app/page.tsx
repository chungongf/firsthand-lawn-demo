import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { HeroQuoteForm } from "@/components/HeroQuoteForm";
import { SiteImage } from "@/components/SiteImage";
import { createMetadata } from "@/lib/metadata";
import { PHONE_DISPLAY, PHONE_TEL, RATING_BADGE } from "@/lib/site";

const homeMetadata = createMetadata({
  title: "Firsthand Lawn and Landscape, LLC | 5-Star Lawn Care in Orlando, FL",
  description:
    "5.0-star rated lawn care and landscaping in Orlando, FL (32804). Request a free quote from Firsthand Lawn and Landscape, LLC at (407) 584-3784.",
  path: "/",
});

export const metadata: Metadata = {
  ...homeMetadata,
  title: {
    absolute: "Firsthand Lawn and Landscape, LLC | 5-Star Lawn Care in Orlando, FL",
  },
};

const SERVICES = [
  {
    title: "Recurring Residential Lawn Mowing",
    body: "Weekly or bi-weekly mowing with crisp edging, trimming, and a full blow-off so the property looks finished when the crew leaves.",
    image: "/images/lawn-stripes.webp",
    alt: "Illustrative concept of striped residential lawn turf",
  },
  {
    title: "Landscape Bed Design & Mulching",
    body: "Clean bed lines, fresh mulch, and shrub shaping that frames the house and keeps planting areas neat through Florida’s growing season.",
    image: "/images/mulch-beds.webp",
    alt: "Illustrative concept of mulched landscape beds",
  },
  {
    title: "Sod Installation & Florida-Friendly Plants",
    body: "St. Augustine and Floratam sod refreshes plus water-wise plant upgrades suited to Central Florida yards.",
    image: "/images/sod-installation.webp",
    alt: "Illustrative concept of newly installed sod",
  },
  {
    title: "Shrub Pruning & Seasonal Cleanups",
    body: "Hedge pruning, leaf and palm-frond cleanup, and storm debris tidy-ups that restore curb appeal after weather or overgrowth.",
    image: "/images/shrub-pruning.webp",
    alt: "Illustrative concept of pruned shrubs and hedges",
  },
];

const REASONS = [
  {
    title: "5.0-star track record",
    body: "Public directory listings show a 5.0-star rating across 99 reviews — a clean factual badge for this demonstration concept.",
  },
  {
    title: "Consistent weekly schedule",
    body: "Homeowners looking for dependable residential routes can request weekly or bi-weekly maintenance through the quote builder.",
  },
  {
    title: "Clean edging & full blow-off",
    body: "The service story on this site emphasizes finished edges, trimmed obstacles, and hard surfaces cleared of clippings.",
  },
  {
    title: "Local 32804 crew focus",
    body: "Based at 3720 N Orange Blossom Trl, the concept highlights College Park, the Winter Park corridor, and nearby Orlando neighborhoods.",
  },
];

const AREAS = [
  { name: "Orlando", zip: "32804" },
  { name: "College Park", zip: "32804" },
  { name: "Winter Park corridor", zip: "32789" },
  { name: "Maitland", zip: "32751" },
  { name: "Fairview Shores", zip: "32804" },
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-turf text-white">
        <SiteImage
          src="/images/hero-florida-lawn.webp"
          alt="Illustrative concept of a manicured Florida residential lawn"
          className="absolute inset-0 h-full w-full object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-turf/95 via-turf/80 to-turf/45" />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-6 lg:py-16">
          <div>
            <p className="inline-flex rounded-full bg-leaf px-3 py-1 text-sm font-semibold text-charcoal">
              {RATING_BADGE}
            </p>
            <h1 className="mt-4 max-w-2xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
              5-Star Rated Lawn Care & Landscaping in Orlando, Florida
            </h1>
            <p className="mt-4 max-w-xl text-lg text-white/90">
              Dependable residential lawn maintenance, landscape installation, and curb-appeal
              upgrades trusted by Orlando homeowners.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/quote/"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-leaf px-5 font-semibold text-charcoal"
              >
                Get Your Free Lawn Quote
              </Link>
              <a
                href={PHONE_TEL}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-5 font-semibold text-turf"
              >
                Call {PHONE_DISPLAY}
              </a>
              <Link
                href="/service-areas/"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/50 px-5 font-semibold"
              >
                View Orlando Service Areas
              </Link>
            </div>
            <p className="mt-4 text-sm text-white/75">
              Illustrative Concept Showcase — hero photography is a placeholder visual.
            </p>
          </div>
          <HeroQuoteForm />
        </div>
      </section>

      <section className="bg-stone px-4 py-16 lg:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf">Core services</p>
          <h2 className="mt-2 font-heading text-3xl font-semibold">Lawn care built around a finished yard</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {SERVICES.map((service) => (
              <article key={service.title} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-turf/10">
                <SiteImage src={service.image} alt={service.alt} className="h-48 w-full object-cover" />
                <div className="p-5">
                  <h3 className="font-heading text-xl font-semibold">{service.title}</h3>
                  <p className="mt-2 text-muted">{service.body}</p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-leaf">
                    Illustrative Concept Showcase
                  </p>
                </div>
              </article>
            ))}
          </div>
          <Link href="/services/" className="mt-6 inline-flex min-h-12 items-center font-semibold text-turf">
            See the full services breakdown →
          </Link>
        </div>
      </section>

      <section className="px-4 py-16 lg:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf">Why homeowners look here</p>
          <h2 className="mt-2 font-heading text-3xl font-semibold">Why Orlando Homeowners Choose Firsthand</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {REASONS.map((reason) => (
              <article key={reason.title} className="rounded-2xl bg-stone p-6">
                <h3 className="font-heading text-xl font-semibold">{reason.title}</h3>
                <p className="mt-2 text-muted">{reason.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone px-4 py-16 lg:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf">Local routes</p>
              <h2 className="mt-2 font-heading text-3xl font-semibold">Orlando service areas</h2>
            </div>
            <Link href="/service-areas/" className="inline-flex min-h-12 items-center font-semibold text-turf">
              View all neighborhoods →
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {AREAS.map((area) => (
              <article key={area.name} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-turf/10">
                <h3 className="font-heading text-lg font-semibold">{area.name}</h3>
                <p className="mt-2 inline-flex rounded-full bg-leaf/15 px-3 py-1 text-sm font-semibold text-turf">
                  {area.zip}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

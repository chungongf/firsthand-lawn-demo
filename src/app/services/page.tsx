import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageHero } from "@/components/PageHero";
import { SiteImage } from "@/components/SiteImage";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Lawn Care & Landscaping Services",
  description:
    "Explore recurring lawn mowing, landscape bed design, sod installation, shrub pruning, and seasonal cleanups from Firsthand Lawn and Landscape, LLC in Orlando, FL.",
  path: "/services/",
});

const SERVICES = [
  {
    title: "Recurring Residential Lawn Mowing, Edging, Trimming & Blowing",
    image: "/images/mowing-service.webp",
    alt: "Illustrative concept of residential lawn mowing",
    points: [
      "Mow turf at a consistent height for Florida grass",
      "Edge sidewalks, driveways, and bed lines",
      "Trim around fences, trees, and obstacles",
      "Blow clippings off hard surfaces before leaving",
    ],
  },
  {
    title: "Landscape Bed Design, Mulching & Shrub Pruning",
    image: "/images/mulch-beds.webp",
    alt: "Illustrative concept of mulched landscape beds",
    points: [
      "Refresh bed edges for a cleaner lawn-to-mulch line",
      "Install or top-dress mulch in planting areas",
      "Shape shrubs and hedges for a tidy facade",
      "Keep tropical plantings neat through the growing season",
    ],
  },
  {
    title: "Sod Installation (St. Augustine / Floratam) & Florida-Friendly Plant Upgrades",
    image: "/images/sod-installation.webp",
    alt: "Illustrative concept of St. Augustine sod installation",
    points: [
      "Replace thin or damaged turf with fresh sod",
      "Highlight St. Augustine and Floratam as common Florida options",
      "Upgrade beds with Florida-friendly plants",
      "Plan watering and establishment with the homeowner",
    ],
  },
  {
    title: "Seasonal Yard & Storm Debris Cleanups",
    image: "/images/yard-cleanup.webp",
    alt: "Illustrative concept of a seasonal yard cleanup",
    points: [
      "Clear leaves, palm fronds, and light yard debris",
      "Reset beds and turf after storms",
      "Blow walks, drives, and patio edges",
      "Prepare the property for the next maintenance visit",
    ],
  },
];

const CHECKLIST = [
  "Confirm the property address and gate access",
  "Choose weekly, bi-weekly, or one-time work",
  "Note pets, irrigation heads, and parking",
  "Ask for a walkthrough of beds, turf, and shrubs",
  "Call (407) 584-3784 to confirm current availability",
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Lawn Care & Landscaping Services"
        body="A complete residential offering for Orlando homeowners: recurring mowing, bed work, sod, pruning, and seasonal cleanups."
        image="/images/lawn-stripes.webp"
        imageAlt="Illustrative concept of striped lawn turf"
      />

      <section className="px-4 py-16 lg:px-6">
        <div className="mx-auto grid max-w-7xl gap-8">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="grid overflow-hidden rounded-3xl bg-stone lg:grid-cols-2"
            >
              <SiteImage src={service.image} alt={service.alt} className="h-64 w-full object-cover lg:h-full" />
              <div className="p-6 lg:p-8">
                <p className="text-xs font-semibold uppercase tracking-wide text-leaf">
                  Illustrative Concept Showcase
                </p>
                <h2 className="mt-2 font-heading text-2xl font-semibold">{service.title}</h2>
                <ul className="mt-4 space-y-2 text-muted">
                  {service.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-leaf" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-stone px-4 py-16 lg:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl font-semibold">Service checklist</h2>
            <ul className="mt-6 space-y-3">
              {CHECKLIST.map((item) => (
                <li key={item} className="rounded-2xl bg-white px-4 py-3 shadow-sm">
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/quote/"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-turf px-6 font-semibold text-white"
            >
              Request a Quote
            </Link>
          </div>
          <div>
            <h2 className="font-heading text-3xl font-semibold">Service FAQ</h2>
            <div className="mt-6">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Build a demonstration quote for your yard" />
    </>
  );
}

import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SiteImage } from "@/components/SiteImage";
import { createMetadata } from "@/lib/metadata";
import { ADDRESS_LINE, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Service Areas",
  description:
    "Firsthand Lawn and Landscape, LLC service areas include Orlando 32804, College Park, the Winter Park corridor, Maitland, Fairview Shores, and Lockhart.",
  path: "/service-areas/",
});

const AREAS = [
  {
    name: "Orlando",
    zip: "32804",
    image: "/images/hero-florida-lawn.webp",
    body: "Home base for this demonstration concept, centered on the verified shop address in 32804 and nearby residential streets.",
  },
  {
    name: "College Park",
    zip: "32804",
    image: "/images/college-park-yard.webp",
    body: "Tree-lined College Park lawns benefit from careful mowing, edging, and bed cleanup around established plantings.",
  },
  {
    name: "Winter Park corridor",
    zip: "32789",
    image: "/images/winter-park-yard.webp",
    body: "The Winter Park corridor is highlighted for recurring maintenance and hedge care along shaded residential routes.",
  },
  {
    name: "Maitland",
    zip: "32751",
    image: "/images/maitland-cleanup.webp",
    body: "Maitland properties are included for lawn maintenance, seasonal cleanups, and curb-appeal refreshes.",
  },
  {
    name: "Fairview Shores",
    zip: "32804",
    image: "/images/fairview-shores-yard.webp",
    body: "Fairview Shores yards are part of the nearby 32804 service picture, with open turf and lakeside neighborhood lots.",
  },
  {
    name: "Lockhart",
    zip: "32810",
    image: "/images/backyard-lawn.webp",
    body: "Lockhart and surrounding Central Florida neighborhoods are listed as nearby route coverage to confirm with the business.",
  },
];

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Where the routes run"
        title="Orlando service areas"
        body="Neighborhood coverage for this demonstration concept includes 32804, College Park, the Winter Park corridor, Maitland, Lockhart, Fairview Shores, and surrounding Central Florida communities."
        image="/images/college-park-yard.webp"
        imageAlt="Illustrative concept of a College Park style front yard"
      />

      <section className="px-4 py-12 lg:px-6">
        <div className="mx-auto max-w-7xl rounded-3xl bg-turf px-6 py-8 text-white">
          <h2 className="font-heading text-2xl font-semibold">Local route scheduling</h2>
          <p className="mt-3 max-w-3xl text-white/90">
            Crews working from {ADDRESS_LINE} can group nearby stops across 32804, College Park,
            and the Winter Park corridor. Call{" "}
            <a href={PHONE_TEL} className="font-semibold underline">
              {PHONE_DISPLAY}
            </a>{" "}
            to confirm whether your street is on the current route.
          </p>
        </div>
      </section>

      <section className="px-4 pb-16 lg:px-6">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-3">
          {AREAS.map((area) => (
            <article key={area.name} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-turf/10">
              <SiteImage
                src={area.image}
                alt={`Illustrative concept of a ${area.name} style yard`}
                className="h-44 w-full object-cover"
              />
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-heading text-xl font-semibold">{area.name}</h2>
                  <span className="rounded-full bg-leaf/15 px-3 py-1 text-sm font-semibold text-turf">
                    {area.zip}
                  </span>
                </div>
                <p className="mt-3 text-muted">{area.body}</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-leaf">
                  Illustrative Concept Showcase
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand title="See if your neighborhood is on the route" />
    </>
  );
}

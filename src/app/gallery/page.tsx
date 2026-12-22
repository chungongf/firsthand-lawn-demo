import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/PageHero";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Projects Gallery",
  description:
    "Browse an illustrative concept showcase of lawn stripes, mulch beds, sod refreshes, and yard cleanups for Firsthand Lawn and Landscape, LLC in Orlando.",
  path: "/gallery/",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Illustrative Concept Showcase"
        body="These photographs are original demonstration visuals, not documented jobs from Firsthand Lawn and Landscape, LLC. Use the filters to browse lawn stripes, mulch beds, sod, and cleanups."
        image="/images/curb-appeal-refresh.webp"
        imageAlt="Illustrative concept of a refreshed Florida front yard"
      />
      <section className="bg-stone px-4 py-16 lg:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-turf ring-1 ring-turf/10">
            Illustrative Concept Showcase — placeholder visuals to be confirmed with the business
          </p>
          <GalleryGrid />
        </div>
      </section>
      <CtaBand title="Want this level of finish on your property?" />
    </>
  );
}

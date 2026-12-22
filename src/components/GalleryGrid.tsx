"use client";

import { useMemo, useState } from "react";
import { SiteImage } from "./SiteImage";

const FILTERS = [
  "All",
  "Lawn Stripes & Mowing",
  "Mulch & Beds",
  "Sod & Planting",
  "Yard Cleanups",
] as const;

type Filter = (typeof FILTERS)[number];

const ITEMS: { src: string; alt: string; title: string; category: Exclude<Filter, "All"> }[] = [
  {
    src: "/images/lawn-stripes.webp",
    alt: "Illustrative concept of striped Florida lawn turf",
    title: "Manicured lawn stripes",
    category: "Lawn Stripes & Mowing",
  },
  {
    src: "/images/clean-edging.webp",
    alt: "Illustrative concept of a crisp lawn edge along a sidewalk",
    title: "Clean sidewalk edging",
    category: "Lawn Stripes & Mowing",
  },
  {
    src: "/images/mowing-service.webp",
    alt: "Illustrative concept of a mower leaving striped turf",
    title: "Recurring mowing pattern",
    category: "Lawn Stripes & Mowing",
  },
  {
    src: "/images/backyard-lawn.webp",
    alt: "Illustrative concept of a freshly mowed backyard lawn",
    title: "Even backyard cut",
    category: "Lawn Stripes & Mowing",
  },
  {
    src: "/images/mulch-beds.webp",
    alt: "Illustrative concept of a curved mulch bed with tropical plants",
    title: "Edged mulch beds",
    category: "Mulch & Beds",
  },
  {
    src: "/images/shrub-pruning.webp",
    alt: "Illustrative concept of neatly pruned hedges and shrubs",
    title: "Sculpted shrub line",
    category: "Mulch & Beds",
  },
  {
    src: "/images/curb-appeal-refresh.webp",
    alt: "Illustrative concept of a curb-appeal landscape refresh",
    title: "Front-yard refresh",
    category: "Mulch & Beds",
  },
  {
    src: "/images/college-park-yard.webp",
    alt: "Illustrative concept of a College Park style front yard",
    title: "Shaded neighborhood lawn",
    category: "Lawn Stripes & Mowing",
  },
  {
    src: "/images/sod-installation.webp",
    alt: "Illustrative concept of newly laid St. Augustine sod",
    title: "Fresh sod install",
    category: "Sod & Planting",
  },
  {
    src: "/images/florida-friendly-plants.webp",
    alt: "Illustrative concept of Florida-friendly plantings",
    title: "Florida-friendly plants",
    category: "Sod & Planting",
  },
  {
    src: "/images/fairview-shores-yard.webp",
    alt: "Illustrative concept of a Fairview Shores style lawn",
    title: "Open turf refresh",
    category: "Sod & Planting",
  },
  {
    src: "/images/yard-cleanup.webp",
    alt: "Illustrative concept of a yard cleanup with cleared and uncleared sides",
    title: "Seasonal yard cleanup",
    category: "Yard Cleanups",
  },
  {
    src: "/images/storm-debris.webp",
    alt: "Illustrative concept of stacked palm debris after a storm cleanup",
    title: "Storm debris staging",
    category: "Yard Cleanups",
  },
  {
    src: "/images/maitland-cleanup.webp",
    alt: "Illustrative concept of a tidy Maitland-style home lawn",
    title: "Post-cleanup curb appeal",
    category: "Yard Cleanups",
  },
  {
    src: "/images/winter-park-yard.webp",
    alt: "Illustrative concept of a Winter Park corridor lawn and hedges",
    title: "Corridor hedge care",
    category: "Mulch & Beds",
  },
];

export function GalleryGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = useMemo(
    () => (filter === "All" ? ITEMS : ITEMS.filter((item) => item.category === filter)),
    [filter],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={filter === item}
            onClick={() => setFilter(item)}
            className={`min-h-11 rounded-full px-4 text-sm font-semibold ${
              filter === item ? "bg-turf text-white" : "bg-white text-charcoal ring-1 ring-turf/15"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <figure key={item.src} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-turf/10">
            <SiteImage src={item.src} alt={item.alt} className="h-56 w-full object-cover" priority />
            <figcaption className="p-4">
              <p className="font-heading text-lg font-semibold">{item.title}</p>
              <p className="mt-1 text-sm text-muted">{item.category}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-leaf">
                Illustrative Concept Showcase
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

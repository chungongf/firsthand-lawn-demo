"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "What is included in recurring residential lawn mowing?",
    a: "A typical visit covers mowing, edging along walks and drives, trimming around obstacles, and a full blow-off of hard surfaces. Exact visit details should be confirmed with the business.",
  },
  {
    q: "Do you install St. Augustine or Floratam sod?",
    a: "This demonstration concept highlights sod installation and Florida-friendly plant upgrades as core services. Confirm current sod varieties, prep work, and scheduling by calling (407) 584-3784.",
  },
  {
    q: "Which Orlando neighborhoods are listed on this concept site?",
    a: "The service-area pages highlight Orlando 32804, College Park, the Winter Park corridor, Maitland, Lockhart, Fairview Shores, and surrounding Central Florida neighborhoods.",
  },
  {
    q: "Are the hours and gallery photos official?",
    a: "No. Hours are labeled Sample Hours — To Be Confirmed, and gallery photos are labeled Illustrative Concept Showcase. They are placeholders for this independent demonstration.",
  },
  {
    q: "Does submitting a form on this site send a request?",
    a: "No. Quote and contact forms stay in the browser. After you submit, an on-screen confirmation appears and advises real visitors to call (407) 584-3784.",
  },
];

export function FaqAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className="divide-y divide-turf/10 overflow-hidden rounded-2xl border border-turf/10 bg-white">
      {FAQS.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.q}>
            <button
              type="button"
              className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-lg font-semibold text-charcoal"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? -1 : index)}
            >
              {item.q}
              <span aria-hidden className="text-leaf">
                {expanded ? "–" : "+"}
              </span>
            </button>
            {expanded ? <p className="px-5 pb-5 text-muted">{item.a}</p> : null}
          </div>
        );
      })}
    </div>
  );
}

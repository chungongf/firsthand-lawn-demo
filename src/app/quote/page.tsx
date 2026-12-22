import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { QuoteBuilderForm } from "@/components/QuoteBuilderForm";
import { createMetadata } from "@/lib/metadata";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Request a Quote",
  description:
    "Build a client-side lawn care quote for Firsthand Lawn and Landscape, LLC in Orlando. This demonstration form does not send data; call (407) 584-3784 for a real request.",
  path: "/quote/",
});

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Free quote"
        title="Request a lawn care quote"
        body="Use the interactive quote builder to outline services, property size, and schedule. Submission stays on this page and does not send a network request."
        image="/images/sod-installation.webp"
        imageAlt="Illustrative concept of a sod installation"
      />
      <section className="bg-stone px-4 py-16 lg:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="rounded-3xl bg-turf p-6 text-white lg:p-8">
            <h2 className="font-heading text-2xl font-semibold">What happens after you submit</h2>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-white/90">
              <li>The form validates your details in the browser.</li>
              <li>A confirmation card appears with a summary of the request.</li>
              <li>
                Real visitors should call{" "}
                <a href={PHONE_TEL} className="font-semibold underline">
                  {PHONE_DISPLAY}
                </a>{" "}
                to reach Firsthand Lawn and Landscape, LLC.
              </li>
            </ol>
            <p className="mt-6 text-sm text-white/75">
              This page is part of an independent website demonstration concept and is not a live
              booking system.
            </p>
          </aside>
          <QuoteBuilderForm />
        </div>
      </section>
    </>
  );
}

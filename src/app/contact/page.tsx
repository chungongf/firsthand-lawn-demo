import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { createMetadata } from "@/lib/metadata";
import {
  ADDRESS_CITY,
  ADDRESS_LINE,
  ADDRESS_STREET,
  MAP_EMBED_SRC,
  PHONE_DISPLAY,
  PHONE_TEL,
} from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description:
    "Contact Firsthand Lawn and Landscape, LLC at 3720 N Orange Blossom Trl, Orlando, FL 32804 or call (407) 584-3784. Demonstration inquiry form stays in the browser.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Call, visit, or preview an inquiry"
        body="Use the verified phone and address below. Sample hours and the demonstration form are clearly labeled so visitors know what still needs confirmation."
        image="/images/fairview-shores-yard.webp"
        imageAlt="Illustrative concept of an Orlando neighborhood lawn"
      />
      <section className="px-4 py-16 lg:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div className="space-y-5">
            <article className="rounded-3xl bg-stone p-6">
              <h2 className="font-heading text-2xl font-semibold">Business details</h2>
              <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-muted">Phone</p>
              <a href={PHONE_TEL} className="mt-1 inline-flex min-h-12 items-center text-2xl font-semibold text-turf">
                {PHONE_DISPLAY}
              </a>
              <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-muted">Address</p>
              <p className="mt-1 text-lg">
                {ADDRESS_STREET}
                <br />
                {ADDRESS_CITY}
              </p>
              <p className="sr-only">{ADDRESS_LINE}</p>
            </article>

            <article className="rounded-3xl border border-turf/10 bg-white p-6">
              <p className="inline-flex rounded-full bg-leaf/15 px-3 py-1 text-sm font-semibold text-turf">
                Sample Hours — To Be Confirmed
              </p>
              <ul className="mt-4 space-y-2 text-muted">
                <li className="flex justify-between gap-4">
                  <span>Monday – Friday</span>
                  <span>7:30 AM – 5:30 PM</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span>Saturday</span>
                  <span>8:00 AM – 2:00 PM</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span>Sunday</span>
                  <span>Closed</span>
                </li>
              </ul>
              <p className="mt-4 text-sm text-muted">
                These hours are placeholders for the demonstration concept and should be confirmed
                with the business.
              </p>
            </article>

            <div className="overflow-hidden rounded-3xl ring-1 ring-turf/10">
              <iframe
                title="Map of 3720 N Orange Blossom Trl, Orlando, FL 32804"
                src={MAP_EMBED_SRC}
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SiteImage } from "@/components/SiteImage";
import { createMetadata } from "@/lib/metadata";
import { ADDRESS_LINE, PHONE_DISPLAY, PHONE_TEL, RATING_BADGE } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "About Us",
  description:
    "Learn about Firsthand Lawn and Landscape, LLC, a local Orlando 32804 lawn care team focused on consistency, curb appeal, and a 5.0-star public rating across 99 reviews.",
  path: "/about/",
});

const STANDARDS = [
  {
    title: "Punctual routes",
    body: "Residential lawn care works best when visits land on a predictable day. This concept emphasizes consistent scheduling for Orlando homeowners.",
  },
  {
    title: "Commercial-grade blades",
    body: "A clean cut starts with sharp equipment. The service story here highlights professional mowing rather than a rushed pass.",
  },
  {
    title: "Clean gate-latch habits",
    body: "Crews working residential yards should leave gates as they found them and treat each property with care.",
  },
  {
    title: "Clear communication",
    body: "Questions about weekly service, one-time cleanups, or landscape work should go directly to the verified business phone.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the team"
        title="A local Orlando lawn care crew focused on consistency"
        body="Firsthand Lawn and Landscape, LLC is presented here as a 32804 lawn care and landscaping team known for crisp curb appeal and a 5.0-star reputation across 99 public reviews."
        image="/images/about-crew.webp"
        imageAlt="Illustrative concept of residential trimming along a fence line"
      />

      <section className="px-4 py-16 lg:px-6">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="inline-flex rounded-full bg-leaf/15 px-3 py-1 text-sm font-semibold text-turf">
              {RATING_BADGE}
            </p>
            <h2 className="mt-4 font-heading text-3xl font-semibold">Built around the details homeowners notice</h2>
            <p className="mt-4 text-muted">
              This independent demonstration concept tells a straightforward local story: a lawn
              and landscape company operating from {ADDRESS_LINE}, serving nearby neighborhoods
              with recurring maintenance, bed work, sod, and seasonal cleanups.
            </p>
            <p className="mt-4 text-muted">
              No founder biography, founding year, license number, or customer quotes are invented
              on this site. The public facts used here are the business name, verified address,
              verified phone, service area, and the 5.0-star rating across 99 public directory
              reviews.
            </p>
            <a href={PHONE_TEL} className="mt-6 inline-flex min-h-12 items-center font-semibold text-turf">
              Call {PHONE_DISPLAY}
            </a>
          </div>
          <figure className="overflow-hidden rounded-3xl">
            <SiteImage
              src="/images/curb-appeal-refresh.webp"
              alt="Illustrative concept of a refreshed Florida front yard"
              className="h-80 w-full object-cover"
            />
            <figcaption className="bg-stone px-4 py-3 text-sm font-semibold text-turf">
              Illustrative Concept Showcase
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-stone px-4 py-16 lg:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-heading text-3xl font-semibold">Core standards</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {STANDARDS.map((item) => (
              <article key={item.title} className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="font-heading text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Talk with the local crew" />
    </>
  );
}

import { SiteImage } from "./SiteImage";

export function PageHero({
  eyebrow,
  title,
  body,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-turf text-white">
      <SiteImage
        src={image}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover opacity-55"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-r from-turf/95 via-turf/80 to-turf/45" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 lg:px-6 lg:py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">{body}</p>
      </div>
    </section>
  );
}

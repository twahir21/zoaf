import Image from "next/image";
import Link from "next/link";

/** Dark opening band for sub-pages; keeps the light nav state and the hero's wave language. */
export default function PageHeader({
  title,
  intro,
  image,
  imageAlt = "",
  imagePosition = "50% 50%",
}: {
  title: React.ReactNode;
  intro: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
}) {
  return (
    <section id="top" data-dark-header className="relative overflow-hidden bg-ocean-night text-white">
      {image && (
        <>
          <div data-hero-photo className="absolute inset-0">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: imagePosition }}
            />
          </div>
          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgb(2_29_54/0.85)_0%,rgb(2_29_54/0.6)_60%,rgb(2_29_54/0.35)_100%)]"
            aria-hidden="true"
          />
        </>
      )}

      <div className="relative mx-auto max-w-7xl px-5 pb-32 pt-36 sm:px-8 md:pb-44 md:pt-44">
        <nav data-intro aria-label="Breadcrumb" className="text-sm text-sky-soft/75">
          <Link href="/" className="link-underline hover:text-white">
            Home
          </Link>
        </nav>
        <h1
          data-hero-title
          className="font-display mt-5 max-w-4xl text-balance text-[clamp(2.75rem,6.5vw,5.25rem)] leading-[1]"
        >
          {title}
        </h1>
        <p data-intro className="mt-6 max-w-xl text-lg leading-relaxed text-sky-soft/90 md:text-xl">
          {intro}
        </p>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[70px] md:h-[110px]" aria-hidden="true">
        <svg data-hero-wave className="swell-slow absolute -left-[5%] bottom-0 h-full w-[110%]" viewBox="0 0 1440 200" preserveAspectRatio="none">
          <path d="M0,90 C240,30 420,40 680,95 C940,150 1160,60 1440,40 L1440,200 L0,200 Z" fill="var(--sky)" />
        </svg>
        <svg data-hero-wave className="swell absolute -left-[5%] bottom-0 h-[80%] w-[110%]" viewBox="0 0 1440 200" preserveAspectRatio="none">
          <path d="M0,60 C300,140 560,150 860,95 C1100,50 1280,40 1440,80 L1440,200 L0,200 Z" fill="var(--paper)" />
        </svg>
      </div>
    </section>
  );
}

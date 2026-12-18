import Image from "next/image";
import { BookIcon, GlobeIcon, TargetIcon, UsersIcon } from "../components/icons";
import {
  aboutCommitment,
  aboutDisciplines,
  aboutFoundations,
  aboutIdentityWords,
  aboutPhilosophy,
  aboutWhoWeAre,
  aboutYouth,
  thematicAreas,
} from "../content";

export function AboutWhoWeAre() {
  return (
    <section className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line pb-6 text-sm font-medium text-ocean">
          <span>{aboutWhoWeAre.taglines[0]}</span>
          <span className="hidden h-1 w-1 rounded-full bg-leaf sm:inline-block" aria-hidden="true" />
          <span className="text-ink-soft">{aboutWhoWeAre.taglines[1]}</span>
        </div>

        <p
          data-statement
          className="font-display mt-10 max-w-5xl text-[clamp(1.6rem,3.2vw,2.75rem)] leading-[1.22] text-ink"
        >
          {aboutWhoWeAre.lead}
        </p>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-16">
          <div data-reveal className="space-y-5 text-lg leading-relaxed text-ink-soft">
            <h2 data-heading className="font-display text-3xl leading-[1.08] text-ink md:text-4xl">
              Who we are
            </h2>
            {aboutWhoWeAre.paragraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? "text-ink" : undefined}>
                {paragraph}
              </p>
            ))}
            <p className="border-t border-line pt-5 font-display text-xl italic text-ocean-deep">
              {aboutWhoWeAre.taglines[2]}
            </p>
          </div>

          <figure data-reveal className="lg:sticky lg:top-28">
            <div data-photo className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
              <Image
                src="/images/pemba-aerial.jpg"
                alt="Aerial view of Pemba Island showing interconnected coastal forest, tidal creeks, and ocean"
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="scale-[1.15] object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-ink-soft">
              Interconnected island ecosystems across Zanzibar — ocean, forest, land, and community
            </figcaption>
          </figure>
        </div>

        <blockquote
          data-reveal
          className="mt-16 rounded-[1.75rem] border border-line bg-paper-2 p-8 md:mt-20 md:p-12"
        >
          <p className="font-display text-balance text-2xl leading-[1.35] text-ink md:text-3xl">
            &ldquo;{aboutWhoWeAre.quote}&rdquo;
          </p>
        </blockquote>
      </div>
    </section>
  );
}

export function AboutPhilosophy() {
  return (
    <section id="philosophy" className="grain relative bg-ocean-deep py-24 text-white md:py-36">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-medium uppercase tracking-wider text-sky-soft">
              Our Philosophy
            </span>
            <h2 data-heading className="font-display mt-5 text-balance text-4xl leading-[1.06] text-white md:text-5xl">
              {aboutPhilosophy.title}
            </h2>
            <p
              data-reveal
              className="mt-6 border-l-2 border-leaf pl-5 font-display text-xl italic leading-relaxed text-sky-soft"
            >
              {aboutPhilosophy.closing}
            </p>
          </div>

          <div data-reveal className="space-y-5 text-lg leading-relaxed text-sky-soft/90">
            {aboutPhilosophy.paragraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? "text-xl text-white" : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* The ZOAFO Philosophy: People – Nature – Knowledge */}
        <div className="mt-20 border-t border-white/15 pt-16 md:mt-24 md:pt-20">
          <div className="grid gap-6 md:grid-cols-2 md:items-end">
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-leaf">
                The ZOAFO Conservation Philosophy
              </span>
              <h3 data-heading className="font-display mt-3 text-3xl leading-[1.08] text-white md:text-5xl">
                People – Nature – Knowledge
              </h3>
            </div>
            <p data-reveal className="text-lg text-sky-soft/85 md:justify-self-end">
              How ZOAFO connects ecological systems with human heritage and interdisciplinary action.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {aboutPhilosophy.pillars.map(({ label, desc }) => (
              <div
                key={label}
                data-reveal
                className="rounded-[1.5rem] border border-white/15 bg-white/5 p-7 md:p-8"
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-leaf">{label}</span>
                <p className="font-display mt-4 text-2xl leading-snug text-white">{desc}</p>
              </div>
            ))}
          </div>

          <div
            data-reveal
            className="mt-6 flex flex-col justify-between gap-4 rounded-[1.5rem] border border-leaf/40 bg-leaf/15 p-7 sm:flex-row sm:items-center md:p-8"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#7df0a4]">
                {aboutPhilosophy.outcomeTitle}
              </span>
              <p className="font-display mt-2 text-2xl text-white md:text-3xl">
                {aboutPhilosophy.outcomeDesc}
              </p>
            </div>
            <GlobeIcon className="h-9 w-9 shrink-0 text-[#7df0a4]" />
          </div>
        </div>

        {/* Six Guiding Pillars */}
        <div className="mt-20 border-t border-white/15 pt-16 md:mt-24 md:pt-20">
          <div className="max-w-3xl">
            <span className="text-xs font-medium uppercase tracking-wider text-sky-soft/80">
              Six Guiding Foundations
            </span>
            <h3 data-heading className="font-display mt-3 text-3xl leading-[1.08] text-white md:text-4xl">
              The principles that shape our identity
            </h3>
          </div>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {aboutFoundations.map(({ title, desc, icon: Icon }, idx) => (
              <li
                key={title}
                data-reveal
                className="rounded-[1.5rem] border border-white/15 bg-ocean-night/45 p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-leaf">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="tabular text-xs font-medium text-sky-soft/60">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <h4 className="font-display mt-6 text-2xl leading-snug text-white">{title}</h4>
                <p className="mt-3 text-sm leading-relaxed text-sky-soft/80">{desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function AboutIdentity() {
  return (
    <section className="bg-paper-2 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <span className="text-xs font-medium uppercase tracking-wider text-ocean">Our Identity</span>
            <h2 data-heading className="font-display mt-3 text-4xl leading-[1.05] text-ink md:text-6xl">
              Listen. Connect. Conserve.
            </h2>
          </div>
          <p data-reveal className="max-w-md text-lg text-ink-soft md:justify-self-end">
            Three commitments that guide how ZOAFO works alongside communities across Zanzibar and beyond.
          </p>
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {aboutIdentityWords.map(({ word, swahili, desc }, index) => (
            <li
              key={word}
              data-reveal
              className="flex flex-col justify-between rounded-[1.75rem] border border-line bg-paper p-8 md:p-10"
            >
              <div>
                <span className="tabular text-xs font-medium text-ink-soft">0{index + 1}</span>
                <h3 className="font-display mt-4 text-4xl leading-none text-ocean-deep md:text-5xl">{word}</h3>
                <p className="mt-3 font-display text-lg italic text-leaf-deep">{swahili}</p>
              </div>
              <p className="mt-6 border-t border-line pt-5 leading-relaxed text-ink-soft">{desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function AboutDisciplinesAndYouth() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Multidisciplinary approach */}
          <div data-reveal className="rounded-[1.75rem] border border-line bg-paper-2/60 p-8 md:p-10">
            <div className="flex items-center gap-3 text-ocean">
              <BookIcon className="h-6 w-6 shrink-0" />
              <span className="text-xs font-medium uppercase tracking-wider">{aboutDisciplines.badge}</span>
            </div>
            <h2 data-heading className="font-display mt-5 text-3xl leading-[1.08] text-ink md:text-4xl">
              {aboutDisciplines.title}
            </h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {aboutDisciplines.disciplines.map((discipline) => (
                <li
                  key={discipline}
                  className="rounded-full border border-line bg-paper px-3.5 py-1.5 text-xs font-medium text-ocean-deep"
                >
                  {discipline}
                </li>
              ))}
            </ul>
            <div className="mt-7 space-y-4 leading-relaxed text-ink-soft">
              {aboutDisciplines.paragraphs.map((paragraph, index) => (
                <p key={index} className={index === 0 ? "text-ink font-medium" : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Youth at the centre */}
          <div data-reveal className="rounded-[1.75rem] border border-line bg-paper-2/60 p-8 md:p-10">
            <div className="flex items-center gap-3 text-leaf-deep">
              <UsersIcon className="h-6 w-6 shrink-0" />
              <span className="text-xs font-medium uppercase tracking-wider">Youth as environmental stakeholders</span>
            </div>
            <h2 data-heading className="font-display mt-5 text-3xl leading-[1.08] text-ink md:text-4xl">
              {aboutYouth.title}
            </h2>
            <div className="mt-7 space-y-4 leading-relaxed text-ink-soft">
              {aboutYouth.paragraphs.map((paragraph, index) => (
                <p key={index} className={index === 0 ? "text-ink font-medium" : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutThematicAreas() {
  return (
    <section id="thematic-areas" className="bg-paper-2 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <span className="text-xs font-medium uppercase tracking-wider text-leaf-deep">Our Focus</span>
            <h2 data-heading className="font-display mt-3 text-balance text-4xl leading-[1.05] text-ink md:text-6xl">
              Five interconnected thematic areas
            </h2>
          </div>
          <p data-reveal className="max-w-md text-lg leading-relaxed text-ink-soft md:justify-self-end">
            Each thematic area connects ecological conservation directly with local livelihoods, traditional knowledge,
            and inclusive community leadership.
          </p>
        </div>

        <ul className="mt-14 border-t border-ink">
          {thematicAreas.map(({ number, title, desc, icon: Icon, image, imageAlt }) => (
            <li
              key={number}
              data-reveal
              className="grid items-center gap-6 border-b border-line py-8 md:grid-cols-[11rem_auto_1fr_1.15fr] md:gap-8 md:py-10"
            >
              <div data-photo className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(min-width: 768px) 11rem, 100vw"
                  className="scale-[1.15] object-cover"
                />
              </div>

              <div className="flex items-center gap-3">
                <span className="tabular font-display text-2xl text-ocean">{number}</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-paper text-leaf-deep">
                  <Icon className="h-5 w-5" />
                </span>
              </div>

              <h3 className="font-display text-2xl leading-tight text-ink md:text-3xl">{title}</h3>

              <p className="leading-relaxed text-ink-soft">{desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AboutCommitment() {
  return (
    <section id="commitment" className="bg-leaf-soft py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="flex items-center gap-3 text-leaf-deep">
              <TargetIcon className="h-6 w-6" />
              <span className="text-xs font-medium uppercase tracking-wider">Looking Ahead</span>
            </div>
            <h2 data-heading className="font-display mt-4 text-balance text-4xl leading-[1.05] text-ink md:text-5xl">
              Our commitment
            </h2>
          </div>

          <div data-reveal className="space-y-5 text-lg leading-relaxed text-ink-soft">
            {aboutCommitment.map((paragraph, index) => (
              <p key={index} className={index === 0 ? "font-display text-2xl leading-[1.35] text-ink" : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

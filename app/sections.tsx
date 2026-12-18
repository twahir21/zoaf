import Image from "next/image";
import Link from "next/link";
import Magnetic from "./components/Magnetic";
import {
  ArrowRightIcon,
  ArrowUpIcon,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  TargetIcon,
} from "./components/icons";
import {
  explore,
  focusAreas,
  siteLinks,
  implementation,
  initials,
  leadershipCommitment,
  leadershipGroups,
  leadershipIntro,
  monogramTones,
  objectives,
  orbit,
  phases,
  programLinks,
  programs,
  risks,
  values,
} from "./content";

export function Hero() {
  return (
    <>
        {/* ═══════════ HERO ═══════════ */}
        <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ocean-night text-white">
          <div data-hero-photo className="absolute inset-0" aria-hidden="true">
            <Image
              src="/images/hero-dolphin.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-[46%_50%] lg:object-[62%_50%]"
            />
          </div>
          <div
            className="absolute inset-0 bg-[linear-gradient(100deg,rgb(2_29_54/0.92)_0%,rgb(2_29_54/0.65)_38%,rgb(2_29_54/0)_68%)] max-lg:bg-[linear-gradient(180deg,rgb(2_29_54/0.9)_0%,rgb(2_29_54/0.55)_55%,rgb(2_29_54/0.2)_100%)]"
            aria-hidden="true"
          />

          <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-44 pt-32 sm:px-8 md:pb-60">
            <div className="max-w-2xl">
              <h1
                data-hero-title
                className="font-display text-balance text-[clamp(3rem,7.4vw,6rem)] font-normal leading-[0.98]"
              >
                Protecting Zanzibar&apos;s{" "}
                <em className="text-[#5fdc8a]">environment</em>
              </h1>

              <p data-intro className="mt-8 max-w-[34rem] text-lg leading-relaxed text-sky-soft/90 md:text-xl">
                Zan Ocean and Agro Forest Organization (ZOAFO) is an environmental management institution. We
                work with communities to conserve land, sea, and forest resources, restore mangroves, and promote
                sustainable development across Zanzibar and Pemba.
              </p>

              <div data-intro className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Magnetic
                  href="#programs"
                  className="group inline-flex items-center gap-3 rounded-full bg-white py-4 pl-7 pr-5 text-base font-medium text-ocean-deep shadow-[0_14px_34px_-12px_rgb(0_0_0/0.5)] transition-colors hover:bg-sky-soft"
                >
                  Our programs
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ocean text-white transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
                    <ArrowRightIcon className="h-4 w-4" />
                  </span>
                </Magnetic>
                <a href="#about" className="link-underline text-base font-medium text-white">
                  Who we are
                </a>
              </div>

              <dl data-intro className="mt-14 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/20 pt-6 text-sm">
                {[
                  ["Since", "2020"],
                  ["Based in", "Bububu, Kibweni, Zanzibar"],
                  ["Strategic plan", "2025–2030"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-sky-soft/70">{k}</dt>
                    <dd className="tabular mt-1 font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Waves drawn from the emblem: sky swell behind, deep swell in front */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[130px] md:h-[190px]" aria-hidden="true">
            <svg data-hero-wave className="swell-slow absolute -left-[5%] bottom-0 h-full w-[110%]" viewBox="0 0 1440 200" preserveAspectRatio="none">
              <path d="M0,90 C240,30 420,40 680,95 C940,150 1160,60 1440,40 L1440,200 L0,200 Z" fill="var(--sky)" />
            </svg>
            <svg data-hero-wave className="swell absolute -left-[5%] bottom-0 h-[80%] w-[110%]" viewBox="0 0 1440 200" preserveAspectRatio="none">
              <path d="M0,60 C300,140 560,150 860,95 C1100,50 1280,40 1440,80 L1440,200 L0,200 Z" fill="var(--ocean-deep)" />
            </svg>
          </div>
        </section>
    </>
  );
}

export function About() {
  return (
    <>
        {/* ═══════════ ABOUT ═══════════ */}
        <section id="about" className="grain relative bg-ocean-deep pb-24 pt-16 text-white md:pb-36 md:pt-24">
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <h2 data-heading className="font-display text-balance max-w-3xl text-4xl leading-[1.05] text-sky-soft md:text-6xl">
              Building a sustainable future for <em className="text-white">Zanzibar</em>
            </h2>

            <p
              data-statement
              className="font-display mt-12 max-w-5xl text-[clamp(1.6rem,3.3vw,2.9rem)] leading-[1.22] text-white"
            >
              ZOAFO is a non-profit, non-governmental environmental management institution established under the
              Societies Act No. 6 of 1995. We work to advance scientific understanding of biological diversity and promote the
              sustainable utilization of natural resources across Tanzania.
            </p>

            <div className="mt-20 grid gap-12 md:mt-28 md:grid-cols-2 md:gap-16">
              {[
                {
                  title: "Our vision",
                  icon: TargetIcon,
                  body: "To be a leading organization in the assistance of appropriate utilization of marine, forest, and terrestrial resources to reach sustainable development in Tanzania.",
                },
                {
                  title: "Our mission",
                  icon: GlobeIcon,
                  body: "To work with communities and other agents on improving sustainable utilization of marine and terrestrial resources, good agricultural practices through education, trainings, innovations, researches, projects, and awareness programs.",
                },
              ].map(({ title, icon: Icon, body }) => (
                <div key={title} data-reveal className="border-t border-white/20 pt-8">
                  <div className="flex items-center gap-3">
                    <Icon className="h-6 w-6 text-leaf" />
                    <h3 className="font-display text-2xl italic">{title}</h3>
                  </div>
                  <p className="mt-5 max-w-[38rem] text-lg leading-relaxed text-sky-soft/85">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
    </>
  );
}

export function Objectives() {
  return (
    <>
        {/* ═══════════ OBJECTIVES ═══════════ */}
        <section className="bg-paper py-24 md:py-36">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <h2 data-heading className="font-display text-balance text-4xl leading-[1.05] md:text-6xl">
                Our objectives
              </h2>
              <p data-reveal className="mt-6 max-w-sm text-lg leading-relaxed text-ink-soft">
                Six commitments that connect the reef, the shoreline, and the farm.
              </p>
              <figure data-reveal className="mt-10 hidden lg:block">
                <div data-photo className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem]">
                  <Image
                    src="/images/mangroves.jpg"
                    alt="Mangrove trees standing in shallow coastal water, their roots exposed at low tide"
                    fill
                    sizes="(min-width: 1024px) 30vw, 0px"
                    className="scale-[1.15] object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-ink-soft">Mangroves on the East African coast</figcaption>
              </figure>
            </div>

            <ul className="border-t border-line">
              {objectives.map(({ icon: Icon, tone, title, desc }) => (
                <li
                  key={title}
                  data-reveal
                  className="group grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-b border-line py-8 md:grid-cols-[auto_14rem_1fr] md:items-baseline md:gap-x-10"
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-700 ease-out-expo group-hover:rotate-[-12deg] group-hover:scale-110 md:self-center ${
                      tone === "ocean" ? "bg-sky-soft text-ocean" : "bg-leaf-soft text-leaf-deep"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display self-center text-2xl leading-tight">{title}</h3>
                  <p className="col-start-2 leading-relaxed text-ink-soft md:col-start-3">{desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
    </>
  );
}

export function PembaBand() {
  return (
    <>
        {/* ═══════════ PHOTO BAND: PEMBA ═══════════ */}
        <section data-band className="relative h-[75svh] min-h-[28rem] overflow-hidden bg-ocean-night" aria-label="Pemba Island">
          <div data-band-media className="absolute inset-0">
            <Image
              src="/images/pemba-aerial.jpg"
              alt="Aerial view of Pemba Island: dense green forest cut by winding tidal creeks"
              fill
              sizes="100vw"
              className="scale-[1.2] object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(2_29_54/0.75)_0%,rgb(2_29_54/0)_55%)]" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-10 text-white sm:px-8 md:pb-14">
            <p data-heading className="font-display max-w-3xl text-balance text-3xl leading-[1.1] md:text-5xl">
              From the forests of Pemba to the reefs of Unguja
            </p>
            <p className="mt-4 text-sm text-sky-soft/80">Pemba Island, Zanzibar archipelago</p>
          </div>
        </section>
    </>
  );
}

export function Programs() {
  return (
    <>
        {/* ═══════════ PROGRAMS ═══════════ */}
        <section id="programs" data-programs className="relative overflow-hidden bg-paper-2 lg:h-screen">
          <div
            data-track
            className="flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto overscroll-x-contain px-5 py-20 [scrollbar-width:none] sm:scroll-px-8 sm:px-8 md:gap-6 md:py-28 lg:h-full lg:w-max lg:snap-none lg:items-stretch lg:gap-8 lg:overflow-visible lg:py-[12vh] lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-[10vw]"
          >
            <div className="flex w-[84vw] max-w-[26rem] shrink-0 snap-start flex-col justify-between lg:w-[30rem] lg:max-w-none lg:pr-10">
              <div>
                <h2 data-heading className="font-display text-balance text-4xl leading-[1.05] md:text-6xl">
                  Our priority programs
                </h2>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
                  Five core programs from our Strategic Plan 2025–2030, driving real, measurable impact across
                  Zanzibar&apos;s marine and terrestrial ecosystems.
                </p>
              </div>
              <p className="mt-8 flex items-center gap-3 text-sm text-ink-soft lg:hidden">
                Swipe to see all five
                <ArrowRightIcon className="h-4 w-4" />
              </p>
              <p className="mt-8 hidden items-center gap-3 text-sm text-ink-soft lg:flex">
                Keep scrolling
                <ArrowRightIcon className="h-4 w-4" />
              </p>
            </div>

            {programs.map(({ title, points, icon: Icon, image, imageAlt, imagePosition }) => (
              <article
                key={title}
                className="relative isolate flex min-h-[28rem] w-[84vw] max-w-[26rem] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[1.75rem] bg-ocean-night p-7 text-white md:p-10 lg:min-h-0 lg:w-[26rem] lg:max-w-none"
              >
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(min-width: 1024px) 26rem, 84vw"
                  className="-z-20 object-cover"
                  style={{ objectPosition: imagePosition }}
                />
                <div
                  className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(2_29_54/0.35)_0%,rgb(2_29_54/0)_28%,rgb(2_29_54/0.55)_55%,rgb(2_29_54/0.94)_100%)]"
                  aria-hidden="true"
                />
                <span
                  data-panel-icon
                  className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md"
                >
                  <Icon className="h-7 w-7" />
                </span>
                <div className="mt-12 lg:mt-0">
                  <h3 className="font-display text-balance text-3xl leading-[1.08] md:text-[2.35rem]">{title}</h3>
                  <ul className="mt-5 space-y-2 leading-snug text-sky-soft/90">
                    {points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <span className="mt-[0.6em] h-px w-3 shrink-0 bg-current" aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="absolute inset-x-0 bottom-0 hidden h-1 bg-line lg:block" aria-hidden="true">
            <div data-progress className="h-full origin-left bg-leaf" />
          </div>
        </section>
    </>
  );
}

export function Goals() {
  return (
    <>
        {/* ═══════════ GOALS ═══════════ */}
        <section id="goals" className="bg-paper py-24 md:py-36">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-6 md:grid-cols-2 md:items-end">
              <h2 data-heading className="font-display text-balance text-4xl leading-[1.05] md:text-6xl">
                Strategic goals &amp; milestones
              </h2>
              <p data-reveal className="max-w-md text-lg leading-relaxed text-ink-soft md:justify-self-end">
                Our 3-year implementation plan, with yearly milestones toward sustainable, long-term impact.
              </p>
            </div>

            <div data-timeline className="relative mt-20">
              <div className="absolute left-0 right-0 top-[7px] hidden h-px bg-line md:block" aria-hidden="true" />
              <div
                data-rail
                className="absolute left-0 right-0 top-[7px] hidden h-px origin-left bg-ocean md:block"
                aria-hidden="true"
              />
              <ol className="grid gap-14 md:grid-cols-3 md:gap-10">
                {phases.map((phase) => (
                  <li key={phase.year} className="relative border-l border-line pl-6 md:border-0 md:pl-0">
                    <span
                      data-dot
                      className={`absolute -left-[7.5px] top-[1px] block h-3.5 w-3.5 rounded-full ring-4 ring-paper md:static ${phase.dot}`}
                      aria-hidden="true"
                    />
                    <div data-reveal className="md:mt-8">
                      <h3 className="font-display text-4xl">{phase.year}</h3>
                      <p className="tabular mt-1 text-sm text-ink-soft">{phase.period}</p>
                      <ul className="mt-6 space-y-3">
                        {phase.items.map((item) => (
                          <li key={item} className="flex gap-3 leading-snug text-ink">
                            <span className={`mt-[0.55em] h-1 w-3 shrink-0 rounded-full ${phase.dot}`} aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-28">
              <h3 data-heading className="font-display text-3xl md:text-4xl">
                Strategic focus areas
              </h3>
              <div className="mt-10">
                <table className="w-full border-collapse text-left max-md:block">
                  <thead className="max-md:hidden">
                    <tr className="border-b-2 border-ink text-sm text-ink-soft">
                      <th scope="col" className="w-[28%] py-4 pr-6 font-medium">Strategic goal</th>
                      <th scope="col" className="py-4 pr-6 font-medium">Key objectives</th>
                      <th scope="col" className="py-4 font-medium">Indicators</th>
                    </tr>
                  </thead>
                  <tbody className="max-md:block max-md:border-t-2 max-md:border-ink">
                    {focusAreas.map((row) => (
                      <tr
                        key={row.goal}
                        data-reveal
                        className="border-b border-line align-top transition-colors hover:bg-paper-2/70 max-md:block max-md:py-6"
                      >
                        <th scope="row" className="font-display py-6 pr-6 text-xl font-normal max-md:block max-md:p-0">
                          {row.goal}
                        </th>
                        <td className="py-6 pr-6 leading-relaxed text-ink-soft max-md:block max-md:p-0 max-md:pt-3">
                          <span className="block text-sm text-ink md:hidden">Key objectives</span>
                          <ul className="space-y-1">
                            {row.objectives.map((o) => <li key={o}>{o}</li>)}
                          </ul>
                        </td>
                        <td className="py-6 leading-relaxed text-ink-soft max-md:block max-md:pt-3 max-md:pb-0">
                          <span className="block text-sm text-ink md:hidden">Indicators</span>
                          <ul className="tabular space-y-1">
                            {row.indicators.map((o) => <li key={o}>{o}</li>)}
                          </ul>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
    </>
  );
}

export function PlanDelivery() {
  return (
    <>
        {/* ═══════════ IMPLEMENTATION & RISK ═══════════ */}
        <section id="plan" className="bg-paper-2 py-24 md:py-36">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
              <div data-orbit className="relative mx-auto aspect-square w-[86%] max-w-[34rem] sm:w-full">
                <div
                  data-orbit-ring
                  className="absolute inset-[8%] rounded-full border border-dashed border-ocean/35"
                  aria-hidden="true"
                />
                <div className="absolute inset-[30%] rounded-full bg-white shadow-[0_20px_50px_-20px_rgb(2_29_54/0.35)]">
                  <Image
                    src="/logo.png"
                    alt="ZOAFO at the centre of its five programs"
                    fill
                    sizes="12rem"
                    className="object-contain p-[12%]"
                  />
                </div>
                <ul>
                  {orbit.map((node) => (
                    <li
                      key={node.label}
                      data-orbit-node
                      className="absolute flex w-max max-w-[7rem] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 text-center text-xs font-medium leading-tight text-ink sm:max-w-[10rem] sm:text-sm"
                      style={{ left: node.left, top: node.top }}
                    >
                      <span className={`h-3.5 w-3.5 rounded-full ring-4 ring-paper-2 ${node.dot}`} aria-hidden="true" />
                      <span className="rounded-full bg-paper px-3 py-1.5 shadow-[0_4px_14px_-6px_rgb(2_29_54/0.25)]">
                        {node.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 data-heading className="font-display text-balance text-4xl leading-[1.05] md:text-6xl">
                  How we deliver the plan
                </h2>
                <p data-reveal className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
                  This strategic plan positions ZOAFO for realistic, impactful growth as a young organization. By
                  focusing on education, mangrove restoration, partnerships, fundraising, and organizational
                  capacity, ZOAFO will build a strong foundation for long-term environmental and community impact
                  in Zanzibar and Pemba.
                </p>
                <dl className="mt-10 border-t border-line">
                  {implementation.map((step) => (
                    <div
                      key={step.title}
                      data-reveal
                      className="grid gap-1 border-b border-line py-5 sm:grid-cols-[11rem_1fr] sm:gap-6"
                    >
                      <dt className="font-display text-xl">{step.title}</dt>
                      <dd className="leading-relaxed text-ink-soft">{step.desc}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="mt-28">
              <h3 data-heading className="font-display text-3xl md:text-4xl">
                Managing risk
              </h3>
              <ul className="mt-10 grid gap-px overflow-hidden rounded-[1.75rem] bg-line md:grid-cols-3">
                {risks.map(({ risk, mitigation }) => (
                  <li key={risk} data-reveal className="bg-paper p-8 md:p-10">
                    <p className="text-sm text-ink-soft">Risk</p>
                    <h4 className="font-display mt-1 text-2xl">{risk}</h4>
                    <p className="mt-8 flex items-center gap-2 text-sm text-leaf-deep">
                      <ArrowRightIcon className="h-4 w-4" />
                      Mitigation
                    </p>
                    <p className="mt-1 leading-relaxed text-ink">{mitigation}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
    </>
  );
}

export function Values() {
  return (
    <>
        {/* ═══════════ VALUES ═══════════ */}
        <section id="values" className="grain relative overflow-hidden bg-ocean-night py-24 text-white md:py-36">
          <div data-bg-drift className="absolute inset-x-0 -top-[15%] h-[130%]" aria-hidden="true">
            <Image src="/images/green-turtle.jpg" alt="" fill sizes="100vw" className="object-cover object-[60%_40%]" />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(2_29_54/0.55)_0%,rgb(2_29_54/0.88)_45%,rgb(2_29_54/0.96)_100%)]" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-6 md:grid-cols-2 md:items-end">
              <h2 data-heading className="font-display text-4xl leading-[1.05] md:text-6xl">
                Our core values
              </h2>
              <p data-reveal className="text-lg text-sky-soft/80 md:justify-self-end">
                The principles that guide everything we do.
              </p>
            </div>

            <ul className="mt-16 grid border-l border-t border-white/15 sm:grid-cols-2 lg:grid-cols-3">
              {values.map(({ title, desc, icon: Icon }) => (
                <li
                  key={title}
                  data-reveal
                  className="group relative overflow-hidden border-b border-r border-white/15 p-8 md:p-10"
                >
                  <span
                    className="absolute inset-0 origin-bottom scale-y-0 bg-ocean transition-transform duration-700 ease-out-expo group-hover:scale-y-100"
                    aria-hidden="true"
                  />
                  <div className="relative">
                    <Icon className="h-8 w-8 text-leaf transition-colors duration-500 group-hover:text-white" />
                    <h3 className="font-display mt-10 text-3xl">{title}</h3>
                    <p className="mt-3 leading-relaxed text-sky-soft/75 transition-colors duration-500 group-hover:text-sky-soft">
                      {desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
    </>
  );
}

export function Team() {
  return (
    <>
        {/* ═══════════ LEADERSHIP OVERVIEW ═══════════ */}
        <section className="bg-paper pt-16 md:pt-24">
          <div className="mx-auto max-w-7xl border-b border-line px-5 pb-16 sm:px-8 md:pb-20">
            <p data-reveal className="max-w-4xl text-xl leading-relaxed text-ink md:text-2xl">
              {leadershipIntro}
            </p>
            <nav data-reveal aria-label="Leadership sections" className="mt-8 flex flex-wrap gap-3">
              {leadershipGroups.map((group) => (
                <a
                  key={group.id}
                  href={`#${group.id}`}
                  className="rounded-full border border-line bg-paper-2/70 px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ocean hover:bg-ocean hover:text-white"
                >
                  {group.title}
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* ═══════════ LEADERSHIP GROUPS ═══════════ */}
        {leadershipGroups.map((group, groupIdx) => (
          <section
            key={group.id}
            id={group.id}
            className={`py-20 md:py-28 ${groupIdx % 2 === 0 ? "bg-paper" : "bg-paper-2"}`}
          >
            <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <h2 data-heading className="font-display text-balance text-3xl leading-[1.08] md:text-5xl">
                  {group.title}
                </h2>
                {group.description && (
                  <p data-reveal className="mt-5 max-w-sm text-lg leading-relaxed text-ink-soft">
                    {group.description}
                  </p>
                )}
              </div>

              <ul className="border-t border-line">
                {group.members.map(({ name, role, bio, photo }, memberIdx) => {
                  const tone = monogramTones[(groupIdx * 3 + memberIdx) % monogramTones.length];
                  return (
                    <li key={name} data-reveal className="group border-b border-line py-10 md:py-12">
                      <div className="grid gap-6 sm:grid-cols-[7.5rem_1fr] sm:gap-8">
                        {photo ? (
                          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[1.5rem] transition-[border-radius,transform] duration-700 ease-out-expo group-hover:-translate-y-1 group-hover:rounded-[50%] sm:h-[7.5rem] sm:w-[7.5rem]">
                            <Image
                              src={photo}
                              alt={`Portrait of ${name}`}
                              fill
                              sizes="7.5rem"
                              className="object-cover"
                            />
                          </div>
                        ) : (
                          <div
                            className={`font-display flex h-24 w-24 shrink-0 items-center justify-center rounded-[1.5rem] text-3xl transition-[border-radius,transform] duration-700 ease-out-expo group-hover:-translate-y-1 group-hover:rounded-[50%] sm:h-[7.5rem] sm:w-[7.5rem] sm:text-4xl ${tone}`}
                            aria-hidden="true"
                          >
                            {initials(name)}
                          </div>
                        )}

                        <div>
                          <h3 className="font-display text-2xl leading-tight text-ink md:text-3xl">{name}</h3>
                          <p className="mt-1.5 text-sm font-medium text-ocean">{role}</p>
                          <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{bio}</p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        ))}

        {/* ═══════════ OUR COMMITMENT ═══════════ */}
        <section id="commitment" className="grain relative bg-ocean-deep py-24 text-white md:py-32">
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <h2 data-heading className="font-display text-balance text-3xl leading-[1.08] text-sky-soft md:text-5xl">
              Our commitment
            </h2>
            <p
              data-statement
              className="font-display mt-8 max-w-5xl text-[clamp(1.35rem,2.4vw,2.1rem)] leading-[1.32] text-white"
            >
              {leadershipCommitment}
            </p>
          </div>
        </section>
    </>
  );
}

export function Cta() {
  return (
    <>
        {/* ═══════════ CTA ═══════════ */}
        <section className="relative overflow-hidden bg-leaf-soft py-28 md:py-40">
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
            <h2 data-heading className="font-display text-balance max-w-4xl text-[clamp(2.75rem,7vw,5.5rem)] leading-[1]">
              Ready to make a <em className="text-leaf-deep">difference</em>?
            </h2>
            <p data-reveal className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft">
              Join ZOAFO in protecting Zanzibar&apos;s marine ecosystems, restoring mangroves, and building a
              sustainable future for local communities.
            </p>
            <div data-reveal className="mt-10 flex flex-wrap items-center gap-4">
              <Magnetic
                href="mailto:membership@zoafo.org"
                className="inline-flex items-center gap-3 rounded-full bg-leaf-deep px-8 py-4 text-base font-medium text-white shadow-[0_10px_30px_-12px_rgb(0_120_43/0.7)] transition-colors hover:bg-ink"
              >
                Become a member
              </Magnetic>
              <Magnetic
                href="mailto:info@zoafo.org"
                className="inline-flex items-center gap-3 rounded-full border border-ink/20 px-8 py-4 text-base font-medium text-ink transition-colors hover:border-ink hover:bg-white/50"
              >
                Partner with us
              </Magnetic>
            </div>
            </div>
            <figure data-reveal className="relative">
              <div data-photo className="relative aspect-square overflow-hidden rounded-[50%_50%_1.75rem_1.75rem]">
                <Image
                  src="/images/ghost-crab.jpg"
                  alt="An orange ghost crab on wet sand at the water's edge"
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="scale-[1.15] object-cover object-[75%_60%]"
                />
              </div>
              <figcaption className="mt-3 text-sm text-ink-soft">Ghost crab on the shoreline</figcaption>
            </figure>
          </div>
        </section>
    </>
  );
}

export function Contact() {
  return (
    <>
        {/* ═══════════ CONTACT ═══════════ */}
        <section id="contact" className="bg-paper py-24 md:py-36">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-6 md:grid-cols-2 md:items-end">
              <h2 data-heading className="font-display text-4xl leading-[1.05] md:text-6xl">
                Contact us
              </h2>
              <p data-reveal className="max-w-md text-lg leading-relaxed text-ink-soft md:justify-self-end">
                Interested in our work? Want to volunteer, donate, or partner with us? We&apos;d love to hear from
                you.
              </p>
            </div>

            <div className="mt-16 grid border-t border-ink md:grid-cols-3">
              <div data-reveal className="border-b border-line py-10 md:border-b-0 md:border-r md:pr-10">
                <MapPinIcon className="h-6 w-6 text-leaf-deep" />
                <h3 className="mt-6 text-sm text-ink-soft">Head office</h3>
                <p className="font-display mt-2 text-2xl leading-snug">
                  Bububu, Kibweni
                  <br />
                  Zanzibar, Tanzania
                </p>
              </div>
              <div data-reveal className="border-b border-line py-10 md:border-b-0 md:border-r md:px-10">
                <MailIcon className="h-6 w-6 text-ocean" />
                <h3 className="mt-6 text-sm text-ink-soft">Email</h3>
                <p className="font-display mt-2 text-2xl leading-snug">
                  <a href="mailto:info@zoafo.org" className="link-underline hover:text-ocean">info@zoafo.org</a>
                  <br />
                  <a href="mailto:membership@zoafo.org" className="link-underline break-all hover:text-ocean">
                    membership@zoafo.org
                  </a>
                </p>
              </div>
              <div data-reveal className="py-10 md:pl-10">
                <PhoneIcon className="h-6 w-6 text-sky" />
                <h3 className="mt-6 text-sm text-ink-soft">Phone</h3>
                <p className="font-display tabular mt-2 text-2xl leading-snug">
                  <a href="tel:+255777203684" className="link-underline hover:text-ocean">+255 777 203 684</a>
                  <br />
                  <a href="tel:+255776147097" className="link-underline hover:text-ocean">+255 776 147 097</a>
                </p>
              </div>
            </div>
          </div>
        </section>
    </>
  );
}

export function Footer() {
  return (
    <>
      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="grain relative overflow-hidden bg-ocean-night pt-20 text-white">
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-white p-1">
                  <Image src="/logo.png" alt="" width={48} height={43} className="h-10 w-auto" />
                </span>
                <span className="font-display text-2xl">ZOAFO</span>
              </div>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-sky-soft/70">
                Zan Ocean and Agro Forest Organization — a non-profit, non-governmental environmental management
                institution registered under the Societies Act No. 6 of 1995, working for the conservation and
                management of the environment in Zanzibar, Tanzania.
              </p>
            </div>

            <div>
              <h4 className="text-sm text-sky-soft/60">Quick links</h4>
              <ul className="mt-4 space-y-2.5">
                {siteLinks.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href} className="text-sky-soft/90 transition-colors hover:text-leaf">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm text-sky-soft/60">Programs</h4>
              <ul className="mt-4 space-y-2.5">
                {programLinks.map((prog) => (
                  <li key={prog}>
                    <Link href="/#programs" className="text-sky-soft/90 transition-colors hover:text-leaf">
                      {prog}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p
            className="font-display pointer-events-none mt-20 select-none text-center text-[22vw] leading-[0.75] text-white/[0.06]"
            aria-hidden="true"
          >
            ZOAFO
          </p>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 md:flex-row">
            <p className="text-sm text-sky-soft/60">
              © 2025 ZOAFO — Zan Ocean and Agro Forest Organization. All rights reserved. Photography via Unsplash.
            </p>
            <Magnetic
              href="#top"
              strength={0.4}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-leaf hover:bg-leaf"
            >
              <span className="sr-only">Back to top</span>
              <ArrowUpIcon className="h-5 w-5" />
            </Magnetic>
          </div>
        </div>
      </footer>
    </>
  );
}

/** Home-page doorway to the dedicated pages, keeps the home scroll short. */
export function Explore() {
  return (
    <section className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 data-heading className="font-display text-balance text-4xl leading-[1.05] md:text-6xl">
          Get to know ZOAFO
        </h2>
        <ul className="mt-12 border-t border-ink">
          {explore.map(({ title, desc, href, image }) => (
            <li key={href} data-reveal>
              <Link
                href={href}
                className="group grid grid-cols-[4.5rem_1fr_auto] items-center gap-5 border-b border-line py-6 transition-colors hover:bg-paper-2/60 md:grid-cols-[8rem_1fr_1.2fr_auto] md:gap-10 md:py-8"
              >
                <span className="relative aspect-square overflow-hidden rounded-2xl md:aspect-[4/3]">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 8rem, 4.5rem"
                    className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110"
                  />
                </span>
                <span className="font-display text-2xl leading-tight md:text-4xl">{title}</span>
                <span className="col-span-3 row-start-2 text-ink-soft md:col-span-1 md:row-start-auto">{desc}</span>
                <span className="col-start-3 row-start-1 flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 transition-[background-color,color,transform] duration-500 ease-out-expo group-hover:translate-x-1 group-hover:bg-ocean group-hover:text-white md:col-start-auto md:row-start-auto">
                  <ArrowRightIcon className="h-5 w-5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Closing doorway at the end of a sub-page. */
export function NextPage({ href, label, title }: { href: string; label: string; title: string }) {
  return (
    <section className="bg-paper-2">
      <Link href={href} className="group mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-14 sm:px-8 md:py-20">
        <span>
          <span className="block text-sm text-ink-soft">{label}</span>
          <span className="font-display mt-2 block text-3xl leading-tight md:text-5xl">{title}</span>
        </span>
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ocean text-white transition-transform duration-500 ease-out-expo group-hover:translate-x-2">
          <ArrowRightIcon className="h-6 w-6" />
        </span>
      </Link>
    </section>
  );
}

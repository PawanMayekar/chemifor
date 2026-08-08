import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "@/components/RevealOnScroll";
import { whyChemifor as content } from "@/lib/pages/why-chemifor";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Why CHEMIFOR",
  description:
    "Independent engineering decisions that deliver better manufacturing outcomes through applied chemistry and chemical engineering.",
};

export default function Page() {
  return (
    <div className="bg-white">
      <section className="relative isolate min-h-[68svh] overflow-hidden bg-navy-obsidian pt-24 md:min-h-[76svh] md:pt-28">
        <Image
          src={content.heroImage}
          alt={content.heroAlt}
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(105deg,rgba(1,10,16,0.92)_0%,rgba(1,10,16,0.8)_45%,rgba(1,10,16,0.45)_100%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-safety-lime"
          aria-hidden
        />

        <div className="relative mx-auto flex min-h-[calc(68svh-6rem)] max-w-7xl flex-col justify-end px-5 pb-12 md:min-h-[calc(76svh-7rem)] md:px-8 md:pb-16">
          <p className="module-label text-safety-lime">{content.eyebrow}</p>
          <h1 className="mt-4 max-w-3xl text-3xl leading-[1.1] font-semibold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[3.25rem]">
            {content.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
            {content.intro[0]}
          </p>
          <div className="mt-8">
            <Link href="/lets-connect" className="btn-trigger btn-trigger-primary">
              Partner with CHEMIFOR
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <RevealOnScroll>
            <div className="max-w-3xl">
              <p className="module-label text-blueprint">Our Approach</p>
              <p className="mt-4 text-base leading-relaxed text-ink/70 md:text-lg">
                {content.intro[1]}
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="border-y border-ink/8 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-3xl">
            <p className="module-label text-blueprint">The CHEMIFOR Difference</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Engineering first — not product first
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/65">
              {content.differenceIntro}
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-module border border-ink/10">
            <div className="hidden grid-cols-[1fr_1fr] bg-navy text-white sm:grid">
              <div className="border-r border-white/10 px-5 py-4">
                <p className="text-xs font-semibold tracking-[0.12em] text-white/45 uppercase">
                  Typical Industry Approach
                </p>
              </div>
              <div className="px-5 py-4">
                <p className="text-xs font-semibold tracking-[0.12em] text-safety-lime uppercase">
                  The CHEMIFOR Approach
                </p>
              </div>
            </div>

            <ul className="divide-y divide-ink/8">
              {content.comparison.map((row, index) => (
                <li
                  key={row.chemifor}
                  className="grid sm:grid-cols-2"
                >
                  <div className="border-b border-ink/8 bg-surface/80 px-4 py-4 sm:border-r sm:border-b-0 sm:px-5">
                    <p className="mb-1 text-[0.65rem] font-semibold tracking-[0.12em] text-ink/35 uppercase sm:hidden">
                      Typical
                    </p>
                    <p className="text-sm text-ink/55 md:text-[0.9375rem]">
                      <span className="mr-2 font-mono text-[0.7rem] text-ink/30">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {row.typical}
                    </p>
                  </div>
                  <div className="bg-white px-4 py-4 sm:px-5">
                    <p className="mb-1 text-[0.65rem] font-semibold tracking-[0.12em] text-blueprint uppercase sm:hidden">
                      CHEMIFOR
                    </p>
                    <p className="text-sm font-medium text-ink md:text-[0.9375rem]">
                      {row.chemifor}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-navy-instrument py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-3xl">
            <p className="module-label text-safety-lime">
              Why Leading Manufacturers Choose CHEMIFOR
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Six reasons engineering teams work with us
            </h2>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {content.reasons.map((item, index) => (
              <RevealOnScroll key={item.title} delay={index * 40}>
                <article className="flex h-full flex-col rounded-module border border-white/10 bg-navy-obsidian/40 p-5 md:p-6">
                  <span className="font-mono text-sm text-blueprint">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    {item.body}
                  </p>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <p className="module-label text-blueprint">The Value We Deliver</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Measurable technical and operational improvement
            </h2>
          </div>

          <ul className="mt-10 grid gap-2.5 sm:grid-cols-2">
            {content.valueDelivered.map((item, index) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-module border border-ink/8 bg-white px-4 py-3.5"
              >
                <span className="mt-0.5 font-mono text-[0.7rem] text-blueprint">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-medium text-ink/80">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-3xl">
            <p className="module-label text-blueprint">Our Engineering Philosophy</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              {content.philosophy}
            </h2>
            <p className="mt-4 text-base text-ink/60">
              Every project follows a structured engineering methodology:
            </p>
          </div>

          <ol className="mt-10 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:grid md:grid-cols-7 md:gap-3 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden">
            {content.methodology.map((step, index) => (
              <li
                key={step}
                className="flex w-[7.5rem] shrink-0 flex-col rounded-module border border-ink/10 bg-surface p-4 md:w-auto"
              >
                <span className="font-mono text-xs text-blueprint">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mt-3 text-sm font-semibold text-ink">{step}</span>
                {index < content.methodology.length - 1 && (
                  <span
                    className="mt-3 hidden text-blueprint md:inline"
                    aria-hidden
                  >
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink/55">
            This disciplined approach ensures that every recommendation is
            technically sound, practically feasible and aligned with the
            customer&apos;s manufacturing objectives.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-instrument py-16 text-white md:py-20">
        <div
          className="pointer-events-none absolute inset-0 module-grid-bg-dark opacity-50"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-safety-lime"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <p className="module-label text-safety-lime">Next step</p>
          <h2 className="mt-3 max-w-3xl text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
            {content.ctaTitle}
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/70 md:text-base">
            {content.ctaBody}
          </p>
          <p className="mt-4 max-w-2xl text-sm font-medium text-safety-lime/90">
            {content.ctaTagline}
          </p>
          <Link
            href="/lets-connect"
            className="btn-trigger btn-trigger-primary mt-8"
          >
            Request a Technical Discussion
            <ArrowIcon />
          </Link>
        </div>
      </section>
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden>
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

import Image from "next/image";
import Link from "next/link";
import IndustryExplorer from "@/components/IndustryExplorer";
import RevealOnScroll from "@/components/RevealOnScroll";
import { industriesPage as content } from "@/lib/pages/industries";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Applied chemistry and engineering solutions across modern manufacturing industries.",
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
          className="absolute inset-0 bg-[linear-gradient(105deg,rgba(1,10,16,0.92)_0%,rgba(1,10,16,0.8)_45%,rgba(1,10,16,0.4)_100%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-safety-lime"
          aria-hidden
        />

        <div className="relative mx-auto flex min-h-[calc(68svh-6rem)] max-w-7xl flex-col justify-end px-5 pb-12 md:min-h-[calc(76svh-7rem)] md:px-8 md:pb-16">
          <p className="module-label text-safety-lime">{content.eyebrow}</p>
          <h1 className="mt-4 max-w-3xl text-3xl leading-[1.1] font-semibold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[3.15rem]">
            {content.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
            {content.intro[0]}
          </p>
          <p className="mt-8 font-mono text-sm tracking-wide text-white/40">
            {String(content.sectors.length).padStart(2, "0")} industry sectors
          </p>
        </div>
      </section>

      <section className="bg-surface py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="max-w-3xl text-base leading-relaxed text-ink/65 md:text-lg">
            {content.intro[1]}
          </p>
        </div>
      </section>

      <section className="border-t border-ink/8 bg-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="module-label text-blueprint">Industry Sectors</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Where process chemistry shapes performance
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/55 md:text-base">
              Select a sector to see typical products, chemical applications and
              how CHEMIFOR adds value.
            </p>
          </div>

          <IndustryExplorer sectors={content.sectors} />
        </div>
      </section>

      <section className="bg-navy-instrument py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <p className="module-label text-safety-lime">
              Common Manufacturing Challenges
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Problems we help solve
            </h2>
            <p className="mt-4 text-base text-white/65">
              {content.challengesIntro}
            </p>
          </div>

          <ul className="mt-10 grid gap-2.5 sm:grid-cols-2">
            {content.challenges.map((item, index) => (
              <RevealOnScroll key={item} delay={(index % 4) * 30}>
                <li className="flex items-start gap-3 rounded-module border border-white/10 bg-navy-obsidian/35 px-4 py-3.5">
                  <span className="mt-0.5 font-mono text-[0.7rem] text-safety-lime">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-snug text-white/80">
                    {item}
                  </span>
                </li>
              </RevealOnScroll>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-16 text-white md:py-20">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-safety-lime"
          aria-hidden
        />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center md:px-8">
          <div className="max-w-2xl">
            <p className="module-label text-safety-lime">Next step</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              {content.ctaTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/70 md:text-base">
              {content.ctaBody}
            </p>
          </div>
          <Link
            href="/lets-connect"
            className="btn-trigger btn-trigger-primary shrink-0"
          >
            Let&apos;s Connect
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

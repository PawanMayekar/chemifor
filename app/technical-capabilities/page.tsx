import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "@/components/RevealOnScroll";
import {
  manufacturing,
  problemSolving,
  processDesign,
  productDevelopment,
  safetyEhs,
} from "@/lib/capabilities/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technical Capabilities",
  description:
    "Engineering expertise across the complete lifecycle of industrial process chemicals.",
};

const summaries = [
  processDesign,
  safetyEhs,
  manufacturing,
  productDevelopment,
  problemSolving,
];

export default function Page() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden border-b border-ink/10 bg-navy-instrument pt-28 pb-16 text-white md:pt-36 md:pb-20">
        <div
          className="pointer-events-none absolute inset-0 module-grid-bg-dark opacity-60"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-safety-lime"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <p className="module-label text-safety-lime">What we do</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Technical Capabilities
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
            Engineering expertise across the complete lifecycle of industrial
            process chemicals — choose an area to explore services and practical
            support.
          </p>
          <p className="mt-8 font-mono text-sm tracking-wide text-white/40">
            {String(summaries.length).padStart(2, "0")} capability areas
          </p>
        </div>
      </section>

      <section className="bg-surface py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <ul className="space-y-5 md:space-y-6">
            {summaries.map((item, index) => (
              <li key={item.slug}>
                <RevealOnScroll delay={index * 50}>
                  <Link
                    href={`/technical-capabilities/${item.slug}`}
                    className="group grid overflow-hidden rounded-module border border-ink/10 bg-white shadow-[0_8px_30px_rgba(2,20,33,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-blueprint/35 hover:shadow-[0_18px_48px_rgba(2,20,33,0.1)] md:grid-cols-[minmax(14rem,0.85fr)_minmax(0,1.15fr)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-navy-obsidian md:aspect-auto md:min-h-[17rem]">
                      <Image
                        src={item.heroImage}
                        alt={item.heroAlt}
                        fill
                        quality={85}
                        sizes="(max-width: 768px) 100vw, 40vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-navy-obsidian/50 to-transparent md:bg-gradient-to-r md:from-transparent md:to-navy-obsidian/20"
                        aria-hidden
                      />
                      <span className="absolute top-4 left-4 inline-flex h-10 min-w-10 items-center justify-center rounded-module bg-safety-lime px-2.5 font-mono text-sm font-bold text-navy-obsidian">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="flex flex-col justify-center p-6 md:p-8 lg:p-10">
                      <p className="text-xs font-semibold tracking-[0.12em] text-blueprint uppercase">
                        {item.services.length} services
                      </p>
                      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                        {item.title}
                      </h2>
                      <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/60 md:text-base">
                        {item.intro[0]}
                      </p>

                      <ul className="mt-5 flex flex-wrap gap-2">
                        {item.services.slice(0, 4).map((service) => (
                          <li
                            key={service.title}
                            className="rounded-module bg-surface px-2.5 py-1.5 text-[0.75rem] font-medium text-ink/60"
                          >
                            {service.title}
                          </li>
                        ))}
                        {item.services.length > 4 && (
                          <li className="rounded-module bg-surface px-2.5 py-1.5 text-[0.75rem] text-ink/40">
                            +{item.services.length - 4} more
                          </li>
                        )}
                      </ul>

                      <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-navy transition-transform group-hover:translate-x-1">
                        Explore this area
                        <span aria-hidden>→</span>
                      </span>
                    </div>
                  </Link>
                </RevealOnScroll>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-14 text-white md:py-16">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-safety-lime"
          aria-hidden
        />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center md:px-8">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Request a Technical Discussion
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/65 md:text-base">
              Tell us about your manufacturing challenge — we&apos;ll bring
              independent engineering perspective.
            </p>
          </div>
          <Link href="/lets-connect" className="btn-trigger btn-trigger-primary">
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

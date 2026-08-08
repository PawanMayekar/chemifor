import Image from "next/image";
import ConnectForm from "@/components/ConnectForm";
import RevealOnScroll from "@/components/RevealOnScroll";
import { letsConnect as content } from "@/lib/pages/lets-connect";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Let's Connect",
  description:
    "Start a technical conversation with CHEMIFOR about manufacturing chemistry, process improvement and engineering solutions.",
};

export default function Page() {
  return (
    <div className="bg-white">
      <section className="relative isolate min-h-[62svh] overflow-hidden bg-navy-obsidian pt-24 md:min-h-[70svh] md:pt-28">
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
          className="absolute inset-0 bg-[linear-gradient(105deg,rgba(1,10,16,0.93)_0%,rgba(1,10,16,0.82)_48%,rgba(1,10,16,0.5)_100%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-safety-lime"
          aria-hidden
        />

        <div className="relative mx-auto flex min-h-[calc(62svh-6rem)] max-w-7xl flex-col justify-end px-5 pb-12 md:min-h-[calc(70svh-7rem)] md:px-8 md:pb-16">
          <p className="module-label text-safety-lime">{content.eyebrow}</p>
          <h1 className="mt-4 max-w-3xl text-3xl leading-[1.1] font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
            {content.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
            {content.intro}
          </p>
          <p className="mt-4 max-w-xl text-sm font-medium text-safety-lime/90 md:text-base">
            {content.note}
          </p>
        </div>
      </section>

      <section className="bg-surface py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <p className="module-label text-blueprint">How We Can Support You</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Five ways to start the conversation
            </h2>
          </div>

          <ul className="mt-10 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {content.supportWays.map((item, index) => (
              <RevealOnScroll key={item.title} delay={index * 35}>
                <li className="flex h-full flex-col rounded-module border border-ink/10 bg-white p-5 md:p-6">
                  <span className="font-mono text-sm text-blueprint">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/60">
                    {item.body}
                  </p>
                </li>
              </RevealOnScroll>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-ink/8 bg-white py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 md:px-8">
          <div>
            <p className="module-label text-blueprint">{content.ctaTitle}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Tell us about your manufacturing challenge
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/60 md:text-base">
              Share a few details and we&apos;ll open a structured technical
              discussion. Fields marked as required help us prepare before we
              connect.
            </p>

            <div className="mt-8">
              <ConnectForm />
            </div>
          </div>

          <aside className="space-y-6 lg:pt-10">
            <div className="rounded-module border border-ink/10 bg-surface p-5 md:p-6">
              <p className="text-xs font-semibold tracking-[0.12em] text-ink/40 uppercase">
                Before We Connect
              </p>
              <p className="mt-3 text-sm text-ink/60">
                Sharing the following information is helpful:
              </p>
              <ul className="mt-4 space-y-2.5">
                {content.beforeConnect.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ink/75"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-safety-lime"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-module border border-ink/10 bg-navy-instrument p-5 text-white md:p-6">
              <p className="module-label text-safety-lime">Contact</p>
              <p className="mt-3 text-lg font-semibold tracking-tight">
                {content.contact.company}
              </p>
              <ul className="mt-5 space-y-3 text-sm text-white/70">
                <li>
                  <span className="block text-xs tracking-[0.1em] text-white/40 uppercase">
                    Email
                  </span>
                  <a
                    href={`mailto:${content.contact.email}`}
                    className="mt-1 inline-block transition-colors hover:text-safety-lime"
                  >
                    {content.contact.email}
                  </a>
                </li>
                <li>
                  <span className="block text-xs tracking-[0.1em] text-white/40 uppercase">
                    Phone
                  </span>
                  <span className="mt-1 block">{content.contact.phone}</span>
                </li>
                <li>
                  <span className="block text-xs tracking-[0.1em] text-white/40 uppercase">
                    Website
                  </span>
                  <span className="mt-1 block">{content.contact.website}</span>
                </li>
                <li>
                  <span className="block text-xs tracking-[0.1em] text-white/40 uppercase">
                    {content.contact.hoursLabel}
                  </span>
                  <span className="mt-1 block">{content.contact.hours}</span>
                  <span className="mt-2 block text-white/45">
                    {content.contact.hoursNote}
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-module border border-ink/10 bg-white p-5 md:p-6">
              <p className="text-xs font-semibold tracking-[0.12em] text-ink/40 uppercase">
                Our Commitment
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">
                {content.commitment}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { capabilityNav } from "@/lib/capabilities/types";
import type { CapabilityContent } from "@/lib/capabilities/types";

function serviceId(title: string, index: number) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `service-${String(index + 1).padStart(2, "0")}-${slug}`;
}

export default function CapabilityPage({
  content,
}: {
  content: CapabilityContent;
}) {
  const area =
    capabilityNav.find((n) => n.href.endsWith(content.slug))?.title ??
    "Capability";

  return (
    <div className="bg-white">
      <section className="relative isolate min-h-[62svh] overflow-hidden bg-navy-obsidian pt-24 md:min-h-[78svh] md:pt-28">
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
          className="absolute inset-0 bg-[linear-gradient(105deg,rgba(1,10,16,0.92)_0%,rgba(1,10,16,0.78)_42%,rgba(1,10,16,0.35)_70%,rgba(1,10,16,0.55)_100%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-safety-lime"
          aria-hidden
        />

        <div className="relative mx-auto flex min-h-[calc(62svh-6rem)] max-w-7xl flex-col justify-end px-5 pb-10 md:min-h-[calc(78svh-7rem)] md:px-8 md:pb-16">
          <Link
            href="/technical-capabilities"
            className="mb-auto inline-flex w-fit items-center gap-2 pt-2 text-sm font-medium text-white/65 transition-colors hover:text-white"
          >
            ← All technical capabilities
          </Link>

          <p className="module-label mt-8 text-safety-lime md:mt-10">{area}</p>
          <h1 className="mt-3 max-w-3xl text-[1.75rem] leading-[1.12] font-semibold tracking-tight text-white sm:text-4xl md:mt-4 md:text-5xl lg:text-[3.25rem]">
            {content.title}
          </h1>

          <div className="mt-5 max-w-2xl space-y-3 text-sm leading-relaxed text-white/75 md:mt-6 md:text-base lg:text-lg">
            <p>{content.intro[0]}</p>
            {content.intro.slice(1).map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="hidden md:block">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="/lets-connect"
              className="btn-trigger btn-trigger-primary w-full sm:w-auto"
            >
              Request a Technical Discussion
              <ArrowIcon />
            </Link>
            <a
              href="#services"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-module border border-white/25 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/10 sm:w-auto"
            >
              View services
              <span aria-hidden>↓</span>
            </a>
          </div>
        </div>
      </section>

      <nav
        aria-label="Technical capability areas"
        className="sticky top-[4.25rem] z-40 border-b border-ink/10 bg-white/95 shadow-[0_8px_24px_rgba(2,20,33,0.04)] backdrop-blur-md"
      >
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <ul className="flex gap-1 overflow-x-auto py-2.5 [-ms-overflow-style:none] [scrollbar-width:none] md:py-3 [&::-webkit-scrollbar]:hidden">
            {capabilityNav.map((item) => {
              const active = item.href.endsWith(content.slug);
              return (
                <li key={item.href} className="shrink-0">
                  <Link
                    href={item.href}
                    className={`block rounded-module px-3 py-2 text-[0.8125rem] font-medium whitespace-nowrap transition-colors md:px-3.5 md:text-sm ${
                      active
                        ? "bg-navy text-white"
                        : "text-ink/60 hover:bg-surface hover:text-navy"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {content.intro.length > 1 && (
        <section className="border-b border-ink/8 bg-surface py-8 md:hidden">
          <div className="mx-auto max-w-7xl space-y-3 px-5 text-sm leading-relaxed text-ink/65">
            {content.intro.slice(1).map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        </section>
      )}

      <section id="services" className="scroll-mt-36 bg-surface py-12 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col gap-4 border-b border-ink/10 pb-8 md:flex-row md:items-end md:justify-between md:gap-6 md:pb-10">
            <div className="max-w-2xl">
              <p className="module-label text-blueprint">Services</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl md:text-4xl">
                What we deliver
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/60 md:text-base">
                Practical engineering support across{" "}
                {content.services.length} focused services in this capability
                area.
              </p>
            </div>
            <p className="font-mono text-sm tracking-wide text-ink/35">
              {String(content.services.length).padStart(2, "0")} services
            </p>
          </div>

          {/* Mobile service jump links */}
          <div className="mt-6 lg:hidden">
            <p className="text-xs font-semibold tracking-[0.12em] text-ink/40 uppercase">
              Jump to service
            </p>
            <ol className="mt-3 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {content.services.map((service, index) => (
                <li key={service.title} className="shrink-0">
                  <a
                    href={`#${serviceId(service.title, index)}`}
                    className="inline-flex items-center gap-2 rounded-module border border-ink/10 bg-white px-3 py-2 text-sm text-ink/70"
                  >
                    <span className="font-mono text-[0.7rem] text-blueprint">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="max-w-[10rem] truncate">{service.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 grid gap-12 md:mt-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
            <aside className="hidden lg:block">
              <div className="sticky top-[8.75rem]">
                <p className="text-xs font-semibold tracking-[0.12em] text-ink/40 uppercase">
                  On this page
                </p>
                <ol className="mt-4 space-y-0.5">
                  {content.services.map((service, index) => (
                    <li key={service.title}>
                      <a
                        href={`#${serviceId(service.title, index)}`}
                        className="group flex items-start gap-3 rounded-module px-2 py-2.5 text-sm leading-snug text-ink/55 transition-colors hover:bg-white hover:text-navy"
                      >
                        <span className="mt-0.5 font-mono text-[0.7rem] text-blueprint group-hover:text-safety-lime">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {service.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>

            <div className="space-y-6 md:space-y-10">
              {content.services.map((service, index) => (
                <article
                  key={service.title}
                  id={serviceId(service.title, index)}
                  className="scroll-mt-40 overflow-hidden rounded-module border border-ink/10 bg-white shadow-[0_12px_40px_rgba(2,20,33,0.04)]"
                >
                  <div className="flex flex-col sm:flex-row">
                    <div className="flex shrink-0 items-center justify-between gap-4 border-b border-ink/8 bg-navy px-5 py-4 sm:w-28 sm:flex-col sm:justify-center sm:border-r sm:border-b-0 sm:px-4 sm:py-8">
                      <span className="text-[0.65rem] tracking-[0.16em] text-white/45 uppercase">
                        Service
                      </span>
                      <span className="font-mono text-3xl font-semibold tracking-tight text-safety-lime sm:text-4xl">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">
                      <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl md:text-[1.75rem]">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm font-medium text-blueprint md:text-base lg:text-lg">
                        {service.tagline}
                      </p>

                      <div className="mt-5 space-y-3 border-l-2 border-safety-lime/70 pl-4 text-sm leading-relaxed text-ink/65 md:text-base">
                        {service.body.split("\n\n").map((para) => (
                          <p key={para.slice(0, 48)}>{para}</p>
                        ))}
                      </div>

                      <div className="mt-8">
                        <p className="text-xs font-semibold tracking-[0.12em] text-ink/40 uppercase">
                          Key Capabilities
                        </p>
                        <ul className="mt-4 grid gap-2 sm:grid-cols-2 sm:gap-2.5">
                          {service.capabilities.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 rounded-module bg-surface px-3.5 py-3 text-sm font-medium text-ink/80 sm:px-4 sm:py-3.5"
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

                      {service.extra?.map((block) => (
                        <div key={block.heading} className="mt-8">
                          <p className="text-xs font-semibold tracking-[0.12em] text-ink/40 uppercase">
                            {block.heading}
                          </p>
                          <ul className="mt-4 grid gap-2 sm:grid-cols-2 sm:gap-2.5">
                            {block.items.map((item) => (
                              <li
                                key={item}
                                className="rounded-module border border-ink/8 bg-surface/70 px-3.5 py-3 text-sm text-ink/70 sm:px-4 sm:py-3.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {content.whyChoose && content.whyChoose.length > 0 && (
        <section className="bg-white py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="max-w-2xl">
              <p className="module-label text-blueprint">Why Choose CHEMIFOR</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl md:text-4xl">
                What sets this capability apart
              </h2>
            </div>
            <ul className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {content.whyChoose.map((item, index) => (
                <li
                  key={item}
                  className="rounded-module border border-ink/10 bg-surface px-4 py-4"
                >
                  <span className="font-mono text-[0.7rem] text-blueprint">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2 text-sm font-medium leading-snug text-ink/80">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {content.industries && content.industries.length > 0 && (
        <section className="border-t border-ink/8 bg-surface py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="module-label text-blueprint">Industries</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl md:text-4xl">
                  Where this capability is applied
                </h2>
              </div>
              <Link
                href="/industries"
                className="btn-trigger btn-trigger-outline shrink-0 self-start md:self-auto"
              >
                Explore all industries
                <ArrowIcon />
              </Link>
            </div>
            <ul className="mt-8 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden">
              {content.industries.map((item) => (
                <li
                  key={item}
                  className="shrink-0 rounded-module border border-ink/10 bg-white px-3.5 py-2.5 text-sm font-medium text-ink/70"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {content.cta && (
        <section className="relative overflow-hidden bg-navy-instrument py-14 text-white md:py-20">
          <div
            className="pointer-events-none absolute inset-0 module-grid-bg-dark opacity-50"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-safety-lime"
            aria-hidden
          />
          <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center md:px-8">
            <div className="max-w-2xl">
              <p className="module-label text-safety-lime">Next step</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
                {content.cta.title}
              </h2>
              {content.cta.body ? (
                <p className="mt-4 text-sm leading-relaxed text-white/70 md:text-base">
                  {content.cta.body}
                </p>
              ) : null}
            </div>
            <Link
              href="/lets-connect"
              className="btn-trigger btn-trigger-primary w-full shrink-0 sm:w-auto"
            >
              Request a Technical Discussion
              <ArrowIcon />
            </Link>
          </div>
        </section>
      )}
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

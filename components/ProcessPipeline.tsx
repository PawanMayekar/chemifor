"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/ScrollContext";

const steps = [
  {
    title: "Understand",
    body: "Define the manufacturing context, operating constraints and chemistry-related performance gaps before proposing solutions.",
  },
  {
    title: "Evaluate",
    body: "Assess process conditions, chemical interactions and technical feasibility through structured engineering analysis.",
  },
  {
    title: "Recommend",
    body: "Select solutions based on technical suitability, safety, environmental impact and long-term operational value.",
  },
  {
    title: "Validate",
    body: "Confirm performance expectations through practical evaluation, risk review and implementation readiness checks.",
  },
  {
    title: "Implement",
    body: "Support controlled deployment with clear process guidance, application parameters and manufacturing alignment.",
  },
  {
    title: "Improve",
    body: "Review outcomes, refine process parameters and strengthen continuous improvement for sustained performance.",
  },
];

export default function ProcessPipeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const lenis = useSmoothScroll();

  useEffect(() => {
    const track = trackRef.current;
    const fill = fillRef.current;
    const pulse = pulseRef.current;
    if (!track || !fill || !pulse) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      fill.style.transform = "scaleY(1)";
      pulse.style.transform = "translate3d(-50%, calc(100% - 8px), 0)";
      setActiveIndex(steps.length - 1);
      return;
    }

    const update = () => {
      const trackRect = track.getBoundingClientRect();
      const trackHeight = trackRect.height;
      if (trackHeight <= 0) return;

      // Progress based on where the viewport mid-line sits along the track
      const viewMid = window.innerHeight * 0.5;
      const progress = Math.min(
        1,
        Math.max(0, (viewMid - trackRect.top) / trackHeight),
      );

      fill.style.transform = `scaleY(${progress})`;
      pulse.style.transform = `translate3d(-50%, ${progress * trackHeight - 8}px, 0)`;

      const nextIndex = Math.min(
        steps.length - 1,
        Math.floor(progress * steps.length + 0.001),
      );
      if (nextIndex !== activeIndexRef.current) {
        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
    };

    update();

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };

    // Always bind native scroll as a baseline (works even if Lenis is late)
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);

    if (lenis) {
      lenis.on("scroll", onScroll);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      if (lenis) lenis.off("scroll", onScroll);
    };
  }, [lenis]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-surface py-20 md:py-28"
      id="process-pipeline"
    >
      <div
        className="pointer-events-none absolute inset-0 module-grid-bg opacity-60"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-end lg:gap-16">
          <div>
            <p className="module-label text-blueprint">How We Work</p>
            <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl md:text-5xl">
              Our technical approach
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-ink/65 lg:justify-self-end lg:pb-1">
            Every manufacturing challenge is different. Our engineering approach
            ensures that every recommendation is based on technical evaluation,
            practical implementation and long-term operational value.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-ink/10 py-4 text-[0.7rem] tracking-[0.14em] text-ink/45 uppercase">
          <span>
            Active stage{" "}
            <span className="font-semibold text-blueprint">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="text-ink/25"> / 0{steps.length}</span>
          </span>
          <span className="hidden h-3 w-px bg-ink/10 sm:block" aria-hidden />
          <span className="font-medium text-ink/70">{steps[activeIndex].title}</span>
          <span className="hidden h-3 w-px bg-ink/10 sm:block" aria-hidden />
          <span>Scroll-linked engineering sequence</span>
        </div>

        <div className="relative mt-14 md:mt-16">
          <div
            ref={trackRef}
            className="absolute top-3 bottom-3 left-5 w-px bg-steel-pipe/25 md:left-1/2 md:-translate-x-px"
            aria-hidden
          >
            <div
              ref={fillRef}
              className="absolute top-0 left-0 h-full w-full origin-top bg-blueprint will-change-transform"
              style={{ transform: "scaleY(0)" }}
            />
            <div
              ref={pulseRef}
              className="absolute top-0 left-1/2 h-4 w-4 rounded-full border-2 border-surface bg-blueprint shadow-[0_0_16px_rgba(27,148,183,0.7)] will-change-transform"
              style={{ transform: "translate3d(-50%, -8px, 0)" }}
            />
          </div>

          <ol className="relative space-y-8 md:space-y-12">
            {steps.map((step, index) => {
              const active = index <= activeIndex;
              const current = index === activeIndex;
              const isLeft = index % 2 === 0;

              return (
                <li
                  key={step.title}
                  className={`relative flex md:items-stretch ${
                    isLeft ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  <span
                    className={`absolute top-8 left-5 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-2 transition-all duration-200 md:left-1/2 ${
                      current
                        ? "scale-125 border-blueprint bg-blueprint shadow-[0_0_16px_rgba(27,148,183,0.65)] ring-4 ring-blueprint/25"
                        : active
                          ? "border-navy-mid bg-navy-mid"
                          : "border-steel-pipe/35 bg-surface"
                    }`}
                    aria-hidden
                  />

                  <span
                    className={`pointer-events-none absolute top-10 hidden h-px w-[calc(50%-2.75rem)] md:block ${
                      isLeft ? "right-1/2 mr-2" : "left-1/2 ml-2"
                    } ${active ? "bg-blueprint/40" : "bg-ink/10"}`}
                    aria-hidden
                  />

                  <article
                    className={`ml-12 w-full max-w-xl overflow-hidden rounded-module border bg-white transition-all duration-200 md:ml-0 md:w-[calc(50%-2.75rem)] ${
                      current
                        ? "border-blueprint/55 shadow-[inset_3px_0_0_0_var(--blueprint-cyan),0_12px_28px_rgba(27,148,183,0.12)]"
                        : active
                          ? "border-ink/12 shadow-[0_8px_20px_rgba(2,20,33,0.04)]"
                          : "border-ink/8 opacity-70"
                    } ${isLeft ? "md:mr-auto" : "md:ml-auto"}`}
                  >
                    <div className="flex items-stretch">
                      <div
                        className={`hidden w-20 shrink-0 flex-col items-center justify-center border-r sm:flex ${
                          current
                            ? "border-blueprint/25 bg-blueprint/10 text-blueprint"
                            : active
                              ? "border-ink/8 bg-surface text-navy-mid"
                              : "border-ink/8 bg-surface/60 text-ink/30"
                        }`}
                      >
                        <span className="text-[0.65rem] tracking-[0.16em] uppercase">
                          Stage
                        </span>
                        <span className="mt-1 font-mono text-2xl font-semibold tracking-tight">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1 p-5 sm:p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <div className="flex items-center gap-3 sm:hidden">
                              <span
                                className={`font-mono text-sm font-semibold ${
                                  current
                                    ? "text-blueprint"
                                    : active
                                      ? "text-navy-mid"
                                      : "text-ink/30"
                                }`}
                              >
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <span className="text-[0.65rem] tracking-[0.14em] text-ink/35 uppercase">
                                Stage
                              </span>
                            </div>
                            <h3
                              className={`text-xl font-semibold tracking-tight sm:text-2xl ${
                                current || active ? "text-ink" : "text-ink/45"
                              }`}
                            >
                              {step.title}
                            </h3>
                          </div>
                          <StepIcon
                            index={index}
                            className={`mt-1 h-8 w-8 shrink-0 ${
                              current
                                ? "text-blueprint"
                                : active
                                  ? "text-navy-mid"
                                  : "text-ink/25"
                            }`}
                          />
                        </div>
                        <p
                          className={`mt-3 text-sm leading-relaxed sm:text-[0.9375rem] ${
                            current || active ? "text-ink/65" : "text-ink/40"
                          }`}
                        >
                          {step.body}
                        </p>
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ink/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm leading-relaxed text-ink/50">
            A practical engineering sequence designed for manufacturing
            environments — not generic consulting frameworks.
          </p>
          <Link
            href="/why-chemifor"
            className="btn-trigger btn-trigger-outline shrink-0"
          >
            Learn About Our Approach
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}

function StepIcon({
  index,
  className,
}: {
  index: number;
  className?: string;
}) {
  const common = {
    viewBox: "0 0 32 32",
    className,
    fill: "none" as const,
    "aria-hidden": true as const,
  };

  switch (index) {
    case 0:
      return (
        <svg {...common}>
          <circle cx="14" cy="14" r="7" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M19.5 19.5L26 26"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 1:
      return (
        <svg {...common}>
          <path
            d="M6 22V10h6v12M14 22V6h6v16M22 22v-8h4v8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 2:
      return (
        <svg {...common}>
          <path
            d="M8 8h16v4H8zM8 14h10v4H8zM8 20h13v4H8z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
    case 3:
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="9" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M11 16.5l3.2 3.2L21.5 12"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 4:
      return (
        <svg {...common}>
          <path
            d="M7 22V10l9-4 9 4v12l-9 4-9-4z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M16 6v20" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path
            d="M8 20c2.5-6 5.5-9 8-9s5.5 3 8 9"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M10 14l3 2 3-4 3 3 3-2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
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

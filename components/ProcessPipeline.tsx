"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/ScrollContext";

const steps = [
  "Understand",
  "Evaluate",
  "Recommend",
  "Validate",
  "Implement",
  "Improve",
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
    const section = sectionRef.current;
    const track = trackRef.current;
    const fill = fillRef.current;
    const pulse = pulseRef.current;
    if (!section || !track || !fill || !pulse) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      fill.style.transform = "scaleY(1)";
      pulse.style.transform = "translate3d(-50%, calc(100% - 6px), 0)";
      setActiveIndex(steps.length - 1);
      return;
    }

    const update = () => {
      const rect = section.getBoundingClientRect();
      const trackHeight = track.offsetHeight;
      if (trackHeight <= 0) return;

      const viewMid = window.innerHeight * 0.45;
      const start = rect.top + track.offsetTop - viewMid;
      const end = start + trackHeight;
      const raw = -start / (end - start || 1);
      const progress = Math.min(1, Math.max(0, raw));

      fill.style.transform = `scaleY(${progress})`;
      pulse.style.transform = `translate3d(-50%, ${progress * trackHeight - 6}px, 0)`;

      const nextIndex = Math.min(
        steps.length - 1,
        Math.floor(progress * steps.length),
      );
      if (nextIndex !== activeIndexRef.current) {
        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
    };

    update();

    if (lenis) {
      lenis.on("scroll", update);
      window.addEventListener("resize", update);
      return () => {
        lenis.off("scroll", update);
        window.removeEventListener("resize", update);
      };
    }

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, [lenis]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-surface py-20 md:py-28"
      id="process-pipeline"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl">
          <p className="module-label text-blueprint">How We Work</p>
          <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl md:text-5xl">
            Our technical approach
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink/65">
            Every manufacturing challenge is different. Our engineering approach
            ensures that every recommendation is based on technical evaluation,
            practical implementation and long-term operational value.
          </p>
        </div>

        <div className="relative mt-16 md:mt-20">
          <div
            ref={trackRef}
            className="absolute top-0 bottom-0 left-4 w-px bg-steel-pipe/25 md:left-1/2 md:-translate-x-px"
            aria-hidden
          >
            <div
              ref={fillRef}
              className="absolute top-0 left-0 h-full w-full origin-top bg-blueprint will-change-transform"
              style={{ transform: "scaleY(0)" }}
            />
            <div
              ref={pulseRef}
              className="absolute top-0 left-1/2 h-3 w-3 rounded-full bg-safety-lime shadow-[0_0_14px_rgba(123,162,42,0.7)] will-change-transform"
              style={{ transform: "translate3d(-50%, -6px, 0)" }}
            />
          </div>

          <ol className="relative space-y-10 md:space-y-16">
            {steps.map((step, index) => {
              const active = index <= activeIndex;
              const isLeft = index % 2 === 0;

              return (
                <li
                  key={step}
                  className={`relative flex md:items-center ${
                    isLeft ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  <span
                    className={`absolute top-5 left-4 z-10 h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 transition-colors duration-150 md:left-1/2 ${
                      active
                        ? "border-safety-lime bg-safety-lime shadow-[0_0_10px_rgba(123,162,42,0.55)]"
                        : "border-steel-pipe/40 bg-surface"
                    }`}
                    aria-hidden
                  />

                  <div
                    className={`ml-10 w-full max-w-md rounded-module border p-5 transition-colors duration-150 md:ml-0 md:w-[calc(50%-2.5rem)] ${
                      active
                        ? "border-blueprint/40 bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]"
                        : "border-ink/10 bg-white/60"
                    } ${isLeft ? "md:mr-auto" : "md:ml-auto"}`}
                  >
                    <span
                      className={`module-label ${
                        active ? "text-blueprint" : "text-steel-pipe"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p
                      className={`mt-3 text-xl font-semibold tracking-tight ${
                        active ? "text-ink" : "text-ink/50"
                      }`}
                    >
                      {step}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <Link
          href="/why-chemifor"
          className="btn-trigger btn-trigger-outline mt-12"
        >
          Learn About Our Approach
          <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" aria-hidden>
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

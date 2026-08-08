"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import RevealOnScroll from "@/components/RevealOnScroll";

const reasons = [
  {
    short: "Chemistry",
    title: "Engineering Chemistry",
    body: "Applying chemical engineering principles to solve complex manufacturing challenges.",
  },
  {
    short: "Independent",
    title: "Independent Technical Expertise",
    body: "Recommendations based on technical suitability and engineering principles — not product promotion.",
  },
  {
    short: "Safety",
    title: "Chemical Safety",
    body: "Helping organizations improve workplace safety through better chemical selection and application.",
  },
  {
    short: "Environment",
    title: "Environmental Protection",
    body: "Supporting responsible manufacturing through environmentally conscious engineering solutions.",
  },
  {
    short: "Sustainable",
    title: "Sustainable Manufacturing",
    body: "Improving manufacturing performance while reducing environmental impact.",
  },
  {
    short: "Experience",
    title: "Practical Manufacturing Experience",
    body: "Nearly three decades of practical experience across diverse engineering and manufacturing industries.",
  },
];

const CX = 50;
const CY = 50;
const RADIUS = 36;

function nodePosition(index: number, total: number) {
  const a = (index / total) * Math.PI * 2 - Math.PI / 2;
  return {
    x: CX + Math.cos(a) * RADIUS,
    y: CY + Math.sin(a) * RADIUS,
  };
}

export default function WhyChoosePanel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotionRef = useRef(false);
  const current = reasons[active];
  const nodes = reasons.map((_, i) => nodePosition(i, reasons.length));
  const activeNode = nodes[active];

  useEffect(() => {
    reduceMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
  }, []);

  useEffect(() => {
    if (paused || reduceMotionRef.current) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % reasons.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section className="relative overflow-hidden bg-navy-obsidian py-20 text-white md:py-28">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_40%,rgba(27,148,183,0.16),transparent_50%),radial-gradient(ellipse_at_85%_70%,rgba(123,162,42,0.1),transparent_45%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <RevealOnScroll>
          <div className="max-w-2xl">
            <p className="module-label text-safety-lime">Why CHEMIFOR</p>
            <h2 className="mt-4 text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl">
              Why engineering &amp; manufacturing companies choose CHEMIFOR
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/65">
              Hover any node in the molecule to explore the strengths that shape
              how we engineer chemistry for manufacturing.
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={100}>
          <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 xl:gap-20">
            {/* Molecular model — left */}
            <div
              className="relative mx-auto w-full max-w-[34rem] lg:mx-0 lg:max-w-none"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocusCapture={() => setPaused(true)}
              onBlurCapture={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                  setPaused(false);
                }
              }}
            >
              <div className="why-orbit-ring why-orbit-ring-a" aria-hidden />
              <div className="why-orbit-ring why-orbit-ring-b" aria-hidden />

              <div className="relative mx-auto aspect-square w-full">
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden
                >
                  <defs>
                    <radialGradient id="why-core-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="rgba(123,162,42,0.35)" />
                      <stop offset="55%" stopColor="rgba(27,148,183,0.12)" />
                      <stop offset="100%" stopColor="transparent" />
                    </radialGradient>
                    <linearGradient
                      id="why-bond-active"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#1b94b7" />
                      <stop offset="100%" stopColor="#7ba22a" />
                    </linearGradient>
                  </defs>

                  <circle cx={CX} cy={CY} r="22" fill="url(#why-core-glow)" />

                  <circle
                    cx={CX}
                    cy={CY}
                    r={RADIUS}
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="0.35"
                    strokeDasharray="1.2 1.8"
                    className="why-dash-spin"
                  />

                  {nodes.map((node, index) => {
                    const selected = index === active;
                    return (
                      <line
                        key={`bond-${index}`}
                        x1={CX}
                        y1={CY}
                        x2={node.x}
                        y2={node.y}
                        stroke={
                          selected
                            ? "url(#why-bond-active)"
                            : "rgba(27,148,183,0.22)"
                        }
                        strokeWidth={selected ? 0.7 : 0.35}
                        strokeLinecap="round"
                        className={selected ? "why-bond-pulse" : undefined}
                      />
                    );
                  })}

                  {nodes.map((node, index) => {
                    const next = nodes[(index + 1) % nodes.length];
                    const selected =
                      index === active || (index + 1) % nodes.length === active;
                    return (
                      <line
                        key={`rim-${index}`}
                        x1={node.x}
                        y1={node.y}
                        x2={next.x}
                        y2={next.y}
                        stroke={
                          selected
                            ? "rgba(123,162,42,0.45)"
                            : "rgba(255,255,255,0.08)"
                        }
                        strokeWidth={selected ? 0.45 : 0.3}
                      />
                    );
                  })}

                  <circle r="1.1" fill="#7ba22a" className="why-energy-dot">
                    <animateMotion
                      key={active}
                      dur="1.1s"
                      repeatCount="indefinite"
                      path={`M ${CX},${CY} L ${activeNode.x},${activeNode.y}`}
                    />
                  </circle>
                </svg>

                {/* Compact nucleus brand mark */}
                <div className="absolute top-1/2 left-1/2 z-10 flex h-[28%] w-[28%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/15 bg-navy-instrument/95 text-center shadow-[0_0_40px_rgba(27,148,183,0.25)] backdrop-blur-md">
                  <span className="module-label text-[0.55rem] text-safety-lime sm:text-[0.65rem]">
                    CHEMIFOR
                  </span>
                  <span className="mt-1 font-mono text-lg font-semibold tracking-tight text-blueprint sm:text-xl">
                    {String(active + 1).padStart(2, "0")}
                  </span>
                </div>

                {reasons.map((item, index) => {
                  const pos = nodes[index];
                  const selected = index === active;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      aria-pressed={selected}
                      aria-label={item.title}
                      onMouseEnter={() => setActive(index)}
                      onFocus={() => setActive(index)}
                      onClick={() => setActive(index)}
                      className={`absolute z-20 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border transition-all duration-300 sm:h-16 sm:w-16 md:h-[4.25rem] md:w-[4.25rem] ${
                        selected
                          ? "scale-110 border-safety-lime bg-safety-lime text-navy-obsidian shadow-[0_0_28px_rgba(123,162,42,0.55)]"
                          : "border-white/15 bg-navy-instrument/90 text-white hover:border-blueprint hover:bg-navy-mid hover:shadow-[0_0_20px_rgba(27,148,183,0.35)]"
                      }`}
                      style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                    >
                      <span
                        className={`font-mono text-[0.65rem] font-semibold tracking-tight ${
                          selected ? "text-navy-obsidian/70" : "text-blueprint"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="mt-0.5 max-w-[3.5rem] truncate text-[0.55rem] leading-tight font-semibold sm:text-[0.62rem]">
                        {item.short}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main content — right (updates on hover) */}
            <div className="relative min-h-[16rem] lg:min-h-[22rem]">
              <div className="relative overflow-hidden rounded-module border border-white/10 bg-navy-instrument/80 p-6 backdrop-blur-sm md:p-8 lg:p-10">
                <div
                  className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-blueprint/10 blur-3xl"
                  aria-hidden
                />
                <span
                  className="pointer-events-none absolute -right-2 -bottom-8 select-none font-mono text-[8rem] leading-none font-semibold text-white/[0.04]"
                  aria-hidden
                >
                  {String(active + 1).padStart(2, "0")}
                </span>

                <p className="module-label text-blueprint">
                  Strength {String(active + 1).padStart(2, "0")} / 0
                  {reasons.length}
                </p>
                <h3
                  key={`title-${active}`}
                  className="why-focus-title mt-4 text-xl font-semibold tracking-tight sm:text-2xl md:text-3xl"
                >
                  {current.title}
                </h3>
                <p
                  key={`body-${active}`}
                  className="why-focus-body mt-4 max-w-md text-sm leading-relaxed text-white/60 sm:text-base"
                >
                  {current.body}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {reasons.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      aria-label={`Show reason ${index + 1}`}
                      onMouseEnter={() => setActive(index)}
                      onClick={() => setActive(index)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        index === active
                          ? "w-7 bg-safety-lime"
                          : "w-1.5 bg-white/20 hover:bg-white/40"
                      }`}
                    />
                  ))}
                </div>

                <Link
                  href="/why-chemifor"
                  className="btn-trigger btn-trigger-primary mt-8"
                >
                  Why CHEMIFOR
                  <ArrowIcon />
                </Link>
              </div>
            </div>
          </div>
        </RevealOnScroll>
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

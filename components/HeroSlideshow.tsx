"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TransitionEvent,
} from "react";

const slides = [
  {
    src: "/Hero/slide-1.png",
    alt: "CHEMIFOR industrial chemistry and engineering",
  },
  {
    src: "/Hero/slide-2.png",
    alt: "CHEMIFOR manufacturing and process solutions",
  },
  {
    src: "/Hero/slide-3.png",
    alt: "CHEMIFOR chemical safety and sustainability",
  },
];

/** Original slides + clone of first so 3→1 always advances forward */
const track = [...slides, slides[0]];

const INTERVAL_MS = 5500;
const TRANSITION_MS = 700;

export default function HeroSlideshow() {
  const [position, setPosition] = useState(0);
  const [animate, setAnimate] = useState(true);
  const locked = useRef(false);

  const realIndex = position % slides.length;

  const goNext = useCallback(() => {
    if (locked.current) return;
    locked.current = true;
    setAnimate(true);
    setPosition((p) => p + 1);
  }, []);

  const goPrev = useCallback(() => {
    if (locked.current) return;
    locked.current = true;

    if (position === 0) {
      // Place on clone instantly, then slide back to the real last slide
      setAnimate(false);
      setPosition(slides.length);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimate(true);
          setPosition(slides.length - 1);
        });
      });
      return;
    }

    setAnimate(true);
    setPosition((p) => p - 1);
  }, [position]);

  const goTo = useCallback(
    (target: number) => {
      if (locked.current || target === realIndex) return;
      locked.current = true;
      setAnimate(true);

      // Last → first: advance onto the clone so motion stays forward
      if (target === 0 && realIndex === slides.length - 1) {
        setPosition(slides.length);
        return;
      }

      setPosition(target);
    },
    [realIndex],
  );

  const onTransitionEnd = useCallback(
    (event: TransitionEvent<HTMLDivElement>) => {
      if (event.propertyName !== "transform") return;

      if (position >= slides.length) {
        setAnimate(false);
        setPosition(0);
      }
      locked.current = false;
    },
    [position],
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const id = window.setInterval(() => {
      goNext();
    }, INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [goNext]);

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-navy-obsidian">
      <div
        className="absolute inset-0 flex will-change-transform"
        style={{
          transform: `translateX(-${position * 100}%)`,
          transition: animate
            ? `transform ${TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
            : "none",
        }}
        onTransitionEnd={onTransitionEnd}
      >
        {track.map((slide, i) => (
          <div
            key={`${slide.src}-${i}`}
            className="relative h-full min-h-[100svh] w-full shrink-0"
            aria-hidden={i !== position && !(position === slides.length && i === 0)}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              quality={90}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-navy-obsidian/75 to-transparent" />

      <button
        type="button"
        aria-label="Previous slide"
        onClick={goPrev}
        className="absolute top-1/2 left-4 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-module border border-white/40 bg-navy-obsidian/70 text-white transition-colors hover:border-white hover:bg-navy-obsidian/90 sm:left-6 md:left-8"
      >
        <ChevronIcon direction="left" />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={goNext}
        className="absolute top-1/2 right-4 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-module border border-white/40 bg-navy-obsidian/70 text-white transition-colors hover:border-white hover:bg-navy-obsidian/90 sm:right-6 md:right-8"
      >
        <ChevronIcon direction="right" />
      </button>

      <div className="absolute right-5 bottom-8 z-20 flex flex-col gap-3 sm:right-8 sm:bottom-10 sm:flex-row sm:items-center md:right-10 md:bottom-12">
        <Link
          href="/technical-capabilities"
          className="btn-trigger btn-trigger-primary shadow-lg shadow-navy-obsidian/30"
        >
          Explore Technical Capabilities
          <ArrowIcon />
        </Link>
        <Link
          href="/lets-connect"
          className="btn-trigger border border-white/50 bg-white text-navy-obsidian shadow-lg shadow-navy-obsidian/30 hover:bg-surface-elevated"
        >
          Let&apos;s Connect
        </Link>
      </div>

      <div className="absolute bottom-8 left-5 z-20 flex gap-2 sm:left-8 md:left-10">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === realIndex}
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === realIndex
                ? "w-8 bg-safety-lime"
                : "w-1.5 bg-white/55 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden>
      <path
        d={direction === "left" ? "M10 3L5 8l5 5" : "M6 3l5 5-5 5"}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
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

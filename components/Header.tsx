"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Home", code: "01" },
  { href: "/who-we-are", label: "Who We Are", code: "02" },
  {
    href: "/technical-capabilities",
    label: "Technical Capabilities",
    code: "03",
    children: [
      { href: "/technical-capabilities/process-design", label: "Process Design & Optimization" },
      { href: "/technical-capabilities/safety-ehs", label: "Safety, EHS & Sustainability" },
      { href: "/technical-capabilities/manufacturing", label: "Chemistry for Manufacturing" },
      { href: "/technical-capabilities/product-development", label: "Product Development" },
      { href: "/technical-capabilities/problem-solving", label: "Challenges & Problem Solving" },
    ],
  },
  { href: "/industries", label: "Industries", code: "04" },
  {
    href: "/knowledge-centre",
    label: "Knowledge Centre",
    code: "05",
    children: [
      { href: "/knowledge-centre/articles", label: "Technical Articles" },
      { href: "/knowledge-centre/guides", label: "Technical Guides" },
      { href: "/knowledge-centre/case-studies", label: "Case Studies" },
      { href: "/knowledge-centre/tools", label: "Engineering Tools" },
    ],
  },
  { href: "/why-chemifor", label: "Why CHEMIFOR", code: "06" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      setScrolled(window.scrollY > 24);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid
          ? "border-b border-white/10 bg-navy-obsidian/90 text-white backdrop-blur-md"
          : "border-b border-white/10 bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-4 px-5 md:px-8">
        <Link href="/" className="group relative z-10 flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center border border-safety-lime/40 bg-safety-lime text-navy-obsidian transition-shadow group-hover:shadow-[0_0_16px_rgba(123,162,42,0.45)]">
            <span className="font-mono text-xs font-bold tracking-tight">C</span>
          </span>
          <span className="text-sm font-semibold tracking-[0.12em] text-white">
            CHEMIFOR
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex">
          {navLinks.map((link) =>
            link.children ? (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => setOpenDropdown(link.href)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={`flex items-center gap-1.5 px-3 py-2 font-mono text-[0.7rem] tracking-[0.08em] uppercase transition-colors ${
                    isActive(link.href)
                      ? "text-safety-lime"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  <span className="text-white/30">{link.code}</span>
                  {link.label}
                  <svg
                    viewBox="0 0 12 12"
                    className={`h-2.5 w-2.5 transition-transform ${
                      openDropdown === link.href ? "rotate-180" : ""
                    }`}
                    fill="none"
                    aria-hidden
                  >
                    <path
                      d="M2 4l4 4 4-4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
                <div
                  className={`absolute left-0 top-full min-w-64 pt-1 transition-all ${
                    openDropdown === link.href
                      ? "visible translate-y-0 opacity-100"
                      : "invisible -translate-y-1 opacity-0"
                  }`}
                >
                  <div className="rounded-module border border-white/10 bg-navy-instrument p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                    {link.children.map((child, i) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="flex items-center gap-2 rounded-module px-3 py-2.5 font-mono text-[0.7rem] tracking-wide text-white/65 transition-colors hover:bg-white/5 hover:text-safety-lime"
                      >
                        <span className="text-blueprint/70">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-1.5 px-3 py-2 font-mono text-[0.7rem] tracking-[0.08em] uppercase transition-colors ${
                  isActive(link.href)
                    ? "text-safety-lime"
                    : "text-white/65 hover:text-white"
                }`}
              >
                <span className="text-white/30">{link.code}</span>
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/lets-connect"
            className="btn-trigger btn-trigger-primary hidden sm:inline-flex"
          >
            Let&apos;s Connect
            <ArrowIcon />
          </Link>

          <button
            type="button"
            className="grid h-9 w-9 place-items-center border border-white/20 xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3.5 w-4">
              <span
                className={`absolute top-0 left-0 h-px w-full bg-white transition-transform ${
                  open ? "translate-y-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute top-1.5 left-0 h-px w-full bg-white transition-opacity ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute top-3 left-0 h-px w-full bg-white transition-transform ${
                  open ? "-translate-y-1.5 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        className={`border-t border-white/10 bg-navy-obsidian xl:hidden ${
          open ? "block" : "hidden"
        }`}
      >
        <nav className="mx-auto flex max-w-[90rem] flex-col gap-0.5 px-5 py-4">
          {navLinks.map((link) => (
            <div key={link.href}>
              <Link
                href={link.href}
                className={`flex items-center gap-2 px-3 py-3 font-mono text-xs tracking-[0.1em] uppercase ${
                  isActive(link.href) ? "text-safety-lime" : "text-white/85"
                }`}
              >
                <span className="text-white/30">{link.code}</span>
                {link.label}
              </Link>
              {link.children?.map((child, i) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className="ml-6 flex items-center gap-2 px-3 py-2 font-mono text-[0.7rem] text-white/50 hover:text-safety-lime"
                >
                  <span className="text-blueprint/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
          <Link
            href="/lets-connect"
            className="btn-trigger btn-trigger-primary mt-3 w-full"
          >
            Let&apos;s Connect
            <ArrowIcon />
          </Link>
        </nav>
      </div>
    </header>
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

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/who-we-are", label: "Who We Are" },
  {
    href: "/technical-capabilities",
    label: "Technical Capabilities",
    children: [
      { href: "/technical-capabilities/process-design", label: "Process Design & Optimization" },
      { href: "/technical-capabilities/safety-ehs", label: "Safety, EHS & Sustainability" },
      { href: "/technical-capabilities/manufacturing", label: "Chemistry for Manufacturing" },
      { href: "/technical-capabilities/product-development", label: "Product Development" },
      { href: "/technical-capabilities/problem-solving", label: "Challenges & Problem Solving" },
    ],
  },
  { href: "/industries", label: "Industries" },
  {
    href: "/knowledge-centre",
    label: "Knowledge Centre",
    children: [
      { href: "/knowledge-centre/articles", label: "Technical Articles" },
      { href: "/knowledge-centre/guides", label: "Technical Guides" },
      { href: "/knowledge-centre/case-studies", label: "Case Studies" },
      { href: "/knowledge-centre/tools", label: "Engineering Tools" },
    ],
  },
  { href: "/why-chemifor", label: "Why CHEMIFOR" },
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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-navy-dark text-white shadow-[0_1px_0_rgba(123,162,42,0.18)]"
          : "bg-transparent text-navy"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="group relative z-10 flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-lime text-white transition-transform duration-300 group-hover:scale-105">
            <span className="text-sm font-bold tracking-tight">C</span>
          </span>
          <span
            className={`font-display text-lg font-medium tracking-[0.06em] transition-colors ${
              solid ? "text-white" : "text-navy"
            }`}
          >
            CHEMIFOR
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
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
                  className={`flex items-center gap-1 rounded-full px-3 py-2 text-sm transition-colors ${
                    isActive(link.href)
                      ? "text-lime"
                      : solid
                        ? "text-white/80 hover:text-white"
                        : "text-navy/75 hover:text-navy"
                  }`}
                >
                  {link.label}
                  <svg
                    viewBox="0 0 12 12"
                    className={`h-3 w-3 transition-transform ${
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
                  className={`absolute left-0 top-full min-w-64 pt-2 transition-all ${
                    openDropdown === link.href
                      ? "visible translate-y-0 opacity-100"
                      : "invisible -translate-y-1 opacity-0"
                  }`}
                >
                  <div className="rounded-2xl border border-white/10 bg-navy-dark p-2 shadow-2xl">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-xl px-3 py-2.5 text-sm text-white/75 transition-colors hover:bg-white/5 hover:text-lime"
                      >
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
                className={`rounded-full px-3 py-2 text-sm transition-colors ${
                  isActive(link.href)
                    ? "text-lime"
                    : solid
                      ? "text-white/80 hover:text-white"
                      : "text-navy/75 hover:text-navy"
                }`}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/lets-connect"
            className="hidden items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98] sm:inline-flex"
          >
            Let&apos;s Connect
            <ArrowIcon />
          </Link>

          <button
            type="button"
            className={`grid h-10 w-10 place-items-center rounded-full border transition-colors lg:hidden ${
              solid ? "border-white/15" : "border-navy/20"
            }`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3.5 w-4">
              <span
                className={`absolute left-0 top-0 h-0.5 w-full transition-transform ${
                  solid ? "bg-white" : "bg-navy"
                } ${open ? "translate-y-1.5 rotate-45" : ""}`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-full transition-opacity ${
                  solid ? "bg-white" : "bg-navy"
                } ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute left-0 top-3 h-0.5 w-full transition-transform ${
                  solid ? "bg-white" : "bg-navy"
                } ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        className={`border-t border-white/10 bg-navy-dark lg:hidden ${
          open ? "block" : "hidden"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
          {navLinks.map((link) => (
            <div key={link.href}>
              <Link
                href={link.href}
                className={`block rounded-xl px-3 py-3 text-base ${
                  isActive(link.href) ? "text-lime" : "text-white/85"
                }`}
              >
                {link.label}
              </Link>
              {link.children?.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className="ml-3 block rounded-xl px-3 py-2 text-sm text-white/55 hover:text-lime"
                >
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
          <Link
            href="/lets-connect"
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-lime px-5 py-3 text-sm font-semibold text-white"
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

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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 text-white transition-[background-color,box-shadow] duration-300 ${
        scrolled || open
          ? "bg-navy-obsidian/95 shadow-[0_8px_24px_rgba(1,10,16,0.35)] backdrop-blur-md"
          : "bg-navy-obsidian/88 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[4.25rem] max-w-[90rem] items-center justify-between gap-3 px-5 md:px-8">
        <Link href="/" className="group relative z-10 flex shrink-0 items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center border border-safety-lime/40 bg-safety-lime text-navy-obsidian transition-shadow group-hover:shadow-[0_0_16px_rgba(123,162,42,0.45)]">
            <span className="font-mono text-sm font-bold tracking-tight">C</span>
          </span>
          <span className="text-base font-semibold tracking-[0.12em] text-white">
            CHEMIFOR
          </span>
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 lg:flex">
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
                  className={`flex items-center gap-1.5 whitespace-nowrap px-2.5 py-2 text-[0.9375rem] font-medium tracking-tight transition-colors xl:px-3 ${
                    isActive(link.href)
                      ? "text-safety-lime"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {link.label}
                  <svg
                    viewBox="0 0 12 12"
                    className={`h-3 w-3 shrink-0 transition-transform ${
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
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-module px-3 py-2.5 text-[0.9375rem] text-white/75 transition-colors hover:bg-white/5 hover:text-safety-lime"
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
                className={`whitespace-nowrap px-2.5 py-2 text-[0.9375rem] font-medium tracking-tight transition-colors xl:px-3 ${
                  isActive(link.href)
                    ? "text-safety-lime"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            className="grid h-9 w-9 place-items-center border border-white/20 lg:hidden"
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
        className={`border-t border-white/10 bg-navy-obsidian lg:hidden ${
          open ? "block" : "hidden"
        }`}
      >
        <nav className="mx-auto flex max-w-[90rem] flex-col gap-0.5 px-5 py-4">
          {navLinks.map((link) => (
            <div key={link.href}>
              <Link
                href={link.href}
                className={`block px-3 py-3 text-base font-medium ${
                  isActive(link.href) ? "text-safety-lime" : "text-white/85"
                }`}
              >
                {link.label}
              </Link>
              {link.children?.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className="ml-4 block px-3 py-2 text-[0.9375rem] text-white/55 hover:text-safety-lime"
                >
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

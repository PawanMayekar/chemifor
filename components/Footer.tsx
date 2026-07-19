import Link from "next/link";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/who-we-are", label: "Who We Are" },
  { href: "/technical-capabilities", label: "Technical Capabilities" },
  { href: "/industries", label: "Industries We Serve" },
  { href: "/why-chemifor", label: "Why CHEMIFOR" },
  { href: "/lets-connect", label: "Let's Connect" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-obsidian text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center border border-safety-lime/40 bg-safety-lime text-navy-obsidian">
              <span className="font-mono text-xs font-bold">C</span>
            </span>
            <div>
              <span className="text-sm font-semibold tracking-[0.12em]">
                CHEMIFOR
              </span>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
            Applied Chemistry &amp; Engineering for Modern Manufacturing
          </p>
        </div>

        <div className="md:col-span-3">
          <h3 className="module-label text-blueprint">Quick Links</h3>
          <ul className="mt-4 space-y-2.5">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/65 transition-colors hover:text-safety-lime"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="module-label text-blueprint">Contact</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/65">
            <li>Address: XYZ</li>
            <li>
              <a
                href="mailto:technical@chemifor.com"
                className="transition-colors hover:text-safety-lime"
              >
                technical@chemifor.com
              </a>
            </li>
            <li>
              <a
                href="tel:+910000000000"
                className="transition-colors hover:text-safety-lime"
              >
                +91-XXXXXXXXXX
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-safety-lime"
              >
                LinkedIn: CHEMIFOR
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p>Copyright © CHEMIFOR. All Rights Reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-safety-lime">
              Privacy Policy
            </Link>
            <Link href="/terms-of-use" className="hover:text-safety-lime">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

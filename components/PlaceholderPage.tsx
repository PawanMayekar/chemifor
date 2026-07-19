import Link from "next/link";
import RevealOnScroll from "@/components/RevealOnScroll";

type PlaceholderPageProps = {
  title: string;
  description?: string;
};

export default function PlaceholderPage({
  title,
  description = "This section is next — the home experience and brand system are live. Content for this page will follow.",
}: PlaceholderPageProps) {
  return (
    <RevealOnScroll>
      <section className="relative isolate overflow-hidden bg-navy-obsidian pt-32 pb-24 text-white">
        <div className="module-grid-bg-dark pointer-events-none absolute inset-0 opacity-40" />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(27,148,183,0.18),transparent_45%),radial-gradient(ellipse_at_10%_80%,rgba(123,162,42,0.1),transparent_50%)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-3xl px-5 md:px-8">
          <div className="glass-panel p-8 md:p-10">
            <p className="module-label text-safety-lime">CHEMIFOR</p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
              {title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/65">
              {description}
            </p>
            <Link href="/" className="btn-trigger btn-trigger-primary mt-8">
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
}

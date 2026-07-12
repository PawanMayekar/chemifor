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
      <section className="relative isolate overflow-hidden bg-forest-dark pt-32 pb-24 text-white">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(123,162,42,0.18),transparent_45%),radial-gradient(ellipse_at_50%_40%,rgba(27,148,183,0.15),transparent_45%),radial-gradient(ellipse_at_10%_80%,rgba(7,43,77,0.55),transparent_50%)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-3xl px-5 md:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-lime uppercase">
            CHEMIFOR
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
            {title}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-white/65">
            {description}
          </p>
          <Link
            href="/"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </RevealOnScroll>
  );
}

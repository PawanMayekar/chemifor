import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "@/components/RevealOnScroll";

const reasons = [
  {
    title: "Engineering Chemistry",
    body: "Applying chemical engineering principles to solve complex manufacturing challenges.",
  },
  {
    title: "Independent Technical Expertise",
    body: "Recommendations based on technical suitability and engineering principles — not product promotion.",
  },
  {
    title: "Chemical Safety",
    body: "Helping organizations improve workplace safety through better chemical selection and application.",
  },
  {
    title: "Environmental Protection",
    body: "Supporting responsible manufacturing through environmentally conscious engineering solutions.",
  },
  {
    title: "Sustainable Manufacturing",
    body: "Improving manufacturing performance while reducing environmental impact.",
  },
  {
    title: "Practical Manufacturing Experience",
    body: "Nearly three decades of practical experience across diverse engineering and manufacturing industries.",
  },
];

const capabilities = [
  {
    href: "/technical-capabilities/process-design",
    title: "Chemical Process Design & Optimization",
    body: "Designing, evaluating and optimizing chemical processes to improve manufacturing efficiency, product quality and operational excellence.",
  },
  {
    href: "/technical-capabilities/safety-ehs",
    title: "Chemical Safety, EHS & Sustainability",
    body: "Replacing hazardous chemicals and strengthening chemical safety, environmental protection and sustainable manufacturing practices.",
  },
  {
    href: "/technical-capabilities/manufacturing",
    title: "Chemistry for Manufacturing",
    body: "Industrial component cleaning, surface preparation, corrosion protection, thermal management and specialized engineering applications.",
  },
  {
    href: "/technical-capabilities/product-development",
    title: "Product Development & Technical Support",
    body: "Supporting product teams in selecting chemical technologies for improved performance and manufacturing efficiency.",
  },
  {
    href: "/technical-capabilities/problem-solving",
    title: "Chemical Challenges & Problem Solving",
    body: "Technical evaluation, root cause analysis, troubleshooting and practical engineering solutions for chemistry-related challenges.",
  },
];

const industries = [
  "Automotive OEMs",
  "Automotive Components",
  "Electrical Equipment",
  "Electronics Manufacturing",
  "Consumer Appliances",
  "Industrial Machinery",
  "Heavy Engineering",
  "General Manufacturing",
];

const steps = [
  "Understand",
  "Evaluate",
  "Recommend",
  "Validate",
  "Implement",
  "Improve",
];

export default function Home() {
  return (
    <>
      <Hero />
      <RevealOnScroll>
        <ManufacturingChange />
      </RevealOnScroll>
      <RevealOnScroll delay={60}>
        <WhyChoose />
      </RevealOnScroll>
      <RevealOnScroll delay={40}>
        <Capabilities />
      </RevealOnScroll>
      <RevealOnScroll delay={60}>
        <Industries />
      </RevealOnScroll>
      <RevealOnScroll delay={40}>
        <HowWeWork />
      </RevealOnScroll>
      <RevealOnScroll delay={60}>
        <ClosingCta />
      </RevealOnScroll>
    </>
  );
}

function Hero() {
  return (
    <section className="relative isolate min-h-[92svh] overflow-hidden bg-navy-dark">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-banner.jpeg"
          alt="Industrial manufacturing, engineering systems and sustainable chemistry"
          fill
          priority
          quality={70}
          sizes="100vw"
          className="object-cover object-[12%_center] sm:object-[18%_center] lg:object-center"
        />
      </div>

      <div className="relative mx-auto flex min-h-[92svh] w-full max-w-[90rem] flex-col justify-end md:flex-row md:items-center md:justify-end">
        {/* Keeps industrial left side open on desktop */}
        <div className="hidden flex-1 md:block" aria-hidden />

        <div className="w-full bg-white px-6 pt-12 pb-14 sm:px-10 md:w-[min(38rem,50%)] md:bg-transparent md:px-8 md:pt-28 md:pb-24 lg:w-[min(42rem,46%)] lg:pr-12 xl:pr-16">
          <HeroCopy />
        </div>
      </div>
    </section>
  );
}

function HeroCopy() {
  return (
    <div className="flex max-w-xl flex-col items-start text-left">
      <p className="animate-fade-up font-display text-xs font-semibold tracking-[0.18em] text-lime uppercase md:text-sm">
        CHEMIFOR
      </p>

      <h1 className="animate-fade-up-delay-1 mt-5 font-display text-4xl leading-[1.12] font-medium tracking-tight text-navy sm:text-5xl lg:text-6xl">
        Applied Chemistry
        <br className="hidden sm:block" />
        <span className="sm:hidden"> </span>
        &amp; Engineering
      </h1>

      <p className="animate-fade-up-delay-2 mt-6 text-base leading-relaxed text-navy/75 sm:text-lg">
        For Chemical Safety · Environmental Protection · Sustainability · Process
        Excellence
      </p>

      <p className="animate-fade-up-delay-2 mt-4 max-w-lg text-sm leading-relaxed text-steel sm:text-base">
        Helping engineering and manufacturing organizations improve chemical
        safety, environmental protection, sustainability and manufacturing
        performance through independent technical expertise and practical
        engineering solutions.
      </p>

      <div className="animate-fade-up-delay-3 mt-10 flex w-full flex-col gap-3 sm:flex-row sm:items-center">
        <Link
          href="/technical-capabilities"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-7 text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98] sm:text-[0.95rem]"
        >
          Explore Technical Capabilities
          <ArrowIcon />
        </Link>
        <Link
          href="/lets-connect"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-navy/15 bg-white px-7 text-sm font-semibold text-navy transition-colors hover:border-lime hover:text-lime sm:text-[0.95rem]"
        >
          Let&apos;s Connect
        </Link>
      </div>
    </div>
  );
}

function ManufacturingChange() {
  return (
    <section className="relative overflow-hidden bg-cream py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] text-forest uppercase">
            The Shift
          </p>
          <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl md:text-5xl">
            Manufacturing is changing.{" "}
            <span className="text-forest">Chemistry must change too.</span>
          </h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-ink/70">
            <p>
              Modern manufacturing is no longer measured only by productivity and
              product quality. Today&apos;s industries are expected to improve
              chemical safety, protect the environment, reduce operational risks,
              comply with evolving regulations and achieve sustainable
              manufacturing without compromising operational efficiency.
            </p>
            <p>
              Industrial process chemicals influence almost every stage of
              manufacturing—from component cleaning and surface preparation to
              thermal management, corrosion protection, assembly and maintenance.
              Yet many manufacturing processes continue to rely on traditional
              chemical practices rather than engineering evaluation.
            </p>
            <p className="font-medium text-ink">
              At CHEMIFOR, we believe better chemistry decisions lead to better
              manufacturing outcomes.
            </p>
          </div>
          <Link
            href="/who-we-are"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-ink"
          >
            Know More About CHEMIFOR
            <ArrowIcon />
          </Link>
        </div>

        <div className="relative min-h-[22rem] overflow-hidden rounded-[2rem] bg-forest-deep md:min-h-[28rem]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(123,162,42,0.35),transparent_40%),radial-gradient(circle_at_70%_60%,rgba(27,148,183,0.25),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(7,43,77,0.9),transparent_50%),linear-gradient(145deg,#072b4d,#021421)]" />
          <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_center,rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:28px_28px]" />
          <div className="absolute inset-6 flex flex-col justify-end rounded-[1.5rem] border border-white/10 p-6 md:inset-8 md:p-8">
            <p className="text-xs tracking-[0.2em] text-lime uppercase">
              Engineering Lens
            </p>
            <p className="mt-3 max-w-xs text-2xl font-semibold text-white md:text-3xl">
              From traditional practice to engineered chemistry.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="bg-forest-deep py-20 text-white md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.22em] text-lime uppercase">
            Why CHEMIFOR
          </p>
          <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Why engineering &amp; manufacturing companies choose CHEMIFOR
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/65">
            Every engineering and manufacturing organization faces unique
            technical challenges. CHEMIFOR combines engineering knowledge,
            chemical expertise and practical manufacturing experience to develop
            technically sound, safer and more sustainable solutions.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item, index) => (
            <div
              key={item.title}
              className="bg-forest-deep p-7 transition-colors hover:bg-navy-mid md:p-8"
            >
              <span className="text-xs font-semibold tracking-[0.18em] text-lime/80">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/why-chemifor"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-lime px-7 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.02]"
          >
            Why CHEMIFOR
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-forest uppercase">
              Technical Capabilities
            </p>
            <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl md:text-5xl">
              Engineering expertise across the complete lifecycle of industrial
              process chemicals.
            </h2>
          </div>
          <Link
            href="/technical-capabilities"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-forest hover:text-ink"
          >
            Explore All Technical Capabilities
            <ArrowIcon />
          </Link>
        </div>

        <div className="mt-14 divide-y divide-ink/10 border-y border-ink/10">
          {capabilities.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="group grid gap-4 py-8 transition-colors md:grid-cols-[4rem_1fr_auto] md:items-start md:gap-8"
            >
              <span className="text-sm font-semibold tracking-[0.14em] text-forest/70">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-xl font-semibold text-ink transition-colors group-hover:text-forest md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/60 md:text-base">
                  {item.body}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-forest transition-transform group-hover:translate-x-1">
                Learn More
                <ArrowIcon />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
      <div
        className="pointer-events-none absolute -left-20 top-0 h-56 w-56 rounded-full bg-forest/25 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.22em] text-lime uppercase">
            Industries We Serve
          </p>
          <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Where industrial process chemicals shape performance
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/60">
            CHEMIFOR supports engineering and manufacturing organizations where
            industrial process chemicals play a critical role in manufacturing
            performance, product quality, equipment reliability, chemical safety
            and sustainability.
          </p>
        </div>

        <ul className="mt-12 flex flex-wrap gap-3">
          {industries.map((industry) => (
            <li key={industry}>
              <span className="inline-flex rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/80 transition-colors hover:border-lime hover:text-lime">
                {industry}
              </span>
            </li>
          ))}
        </ul>

        <Link
          href="/industries"
          className="mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-lime px-7 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.02]"
        >
          Explore Industries
          <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}

function HowWeWork() {
  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.22em] text-forest uppercase">
            How We Work
          </p>
          <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl md:text-5xl">
            Our technical approach
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ink/65">
            Every manufacturing challenge is different. Our engineering approach
            ensures that every recommendation is based on technical evaluation,
            practical implementation and long-term operational value.
          </p>
        </div>

        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {steps.map((step, index) => (
            <li
              key={step}
              className="relative rounded-[1.25rem] border border-ink/10 bg-white px-5 py-6"
            >
              <span className="text-xs font-semibold tracking-[0.16em] text-forest">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 text-lg font-semibold text-ink">{step}</p>
              {index < steps.length - 1 && (
                <span
                  className="pointer-events-none absolute top-1/2 -right-3 hidden h-px w-6 bg-forest/30 lg:block"
                  aria-hidden
                />
              )}
            </li>
          ))}
        </ol>

        <Link
          href="/why-chemifor"
          className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-ink"
        >
          Learn About Our Approach
          <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}

function ClosingCta() {
  return (
    <section className="relative overflow-hidden bg-forest-deep py-24 text-white md:py-32">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(123,162,42,0.22),transparent_50%),radial-gradient(ellipse_at_30%_50%,rgba(27,148,183,0.18),transparent_45%),radial-gradient(ellipse_at_20%_90%,rgba(7,43,77,0.7),transparent_45%)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
        <p className="text-xs font-semibold tracking-[0.22em] text-lime uppercase">
          Let&apos;s Connect
        </p>
        <h2 className="mt-5 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl md:text-5xl">
          Let&apos;s build better manufacturing together
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/65">
          Whether your organization is evaluating safer alternatives to hazardous
          chemicals, improving manufacturing processes, developing new products
          or enhancing chemical safety and sustainability, CHEMIFOR would be
          pleased to understand your technical challenges and explore practical
          engineering solutions.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/lets-connect"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-lime px-7 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.02]"
          >
            Schedule a Technical Discussion
            <ArrowIcon />
          </Link>
          <Link
            href="/lets-connect"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-lime hover:text-lime"
          >
            Let&apos;s Connect
          </Link>
        </div>
      </div>
    </section>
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

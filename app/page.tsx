import Image from "next/image";
import Link from "next/link";
import ProcessPipeline from "@/components/ProcessPipeline";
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
    code: "TC-01",
    href: "/technical-capabilities/process-design",
    title: "Chemical Process Design & Optimization",
    body: "Designing, evaluating and optimizing chemical processes to improve manufacturing efficiency, product quality and operational excellence.",
    span: "md:col-span-2",
  },
  {
    code: "TC-02",
    href: "/technical-capabilities/safety-ehs",
    title: "Chemical Safety, EHS & Sustainability",
    body: "Replacing hazardous chemicals and strengthening chemical safety, environmental protection and sustainable manufacturing practices.",
    span: "",
  },
  {
    code: "TC-03",
    href: "/technical-capabilities/manufacturing",
    title: "Chemistry for Manufacturing",
    body: "Industrial component cleaning, surface preparation, corrosion protection, thermal management and specialized engineering applications.",
    span: "",
  },
  {
    code: "TC-04",
    href: "/technical-capabilities/product-development",
    title: "Product Development & Technical Support",
    body: "Supporting product teams in selecting chemical technologies for improved performance and manufacturing efficiency.",
    span: "",
  },
  {
    code: "TC-05",
    href: "/technical-capabilities/problem-solving",
    title: "Chemical Challenges & Problem Solving",
    body: "Technical evaluation, root cause analysis, troubleshooting and practical engineering solutions for chemistry-related challenges.",
    span: "md:col-span-2",
  },
];

const industries = [
  { abbr: "Au", name: "Automotive OEMs" },
  { abbr: "Ac", name: "Automotive Components" },
  { abbr: "Ee", name: "Electrical Equipment" },
  { abbr: "Em", name: "Electronics Manufacturing" },
  { abbr: "Ca", name: "Consumer Appliances" },
  { abbr: "Im", name: "Industrial Machinery" },
  { abbr: "He", name: "Heavy Engineering" },
  { abbr: "Gm", name: "General Manufacturing" },
];

export default function Home() {
  return (
    <>
      <Hero />
      <RevealOnScroll>
        <ManufacturingChange />
      </RevealOnScroll>
      <RevealOnScroll>
        <WhyChoose />
      </RevealOnScroll>
      <Capabilities />
      <RevealOnScroll>
        <Industries />
      </RevealOnScroll>
      <ProcessPipeline />
      <RevealOnScroll>
        <ClosingCta />
      </RevealOnScroll>
    </>
  );
}

function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-navy-obsidian">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-banner.jpeg"
          alt="Industrial manufacturing, engineering systems and sustainable chemistry"
          fill
          priority
          quality={75}
          sizes="100vw"
          className="object-cover object-[12%_center] brightness-[0.72] contrast-[1.08] sm:object-[18%_center] lg:object-center"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(255deg,rgba(1,10,16,0.25)_0%,rgba(1,10,16,0.45)_42%,rgba(1,10,16,0.82)_100%)]"
          aria-hidden
        />
      </div>

      <div className="pointer-events-none absolute inset-0 z-10" aria-hidden>
        <span className="absolute top-24 left-5 font-mono text-[0.65rem] tracking-wider text-white/40 md:left-8">
          45.021° / −12.330°
        </span>
        <span className="absolute top-24 right-5 font-mono text-[0.65rem] tracking-wider text-white/40 md:right-8">
          ALT.SYS // 01
        </span>
        <span className="absolute bottom-8 left-5 font-mono text-[0.65rem] tracking-wider text-white/35 md:left-8">
          FRAME: PROCESS_EVAL
        </span>
        <span className="absolute right-5 bottom-8 font-mono text-[0.65rem] tracking-wider text-white/35 md:right-8">
          SCAN: ACTIVE
        </span>

        <span className="absolute top-20 left-4 h-4 w-4 border-t border-l border-white/30 md:left-7" />
        <span className="absolute top-20 right-4 h-4 w-4 border-t border-r border-white/30 md:right-7" />
        <span className="absolute bottom-6 left-4 h-4 w-4 border-b border-l border-white/30 md:left-7" />
        <span className="absolute right-4 bottom-6 h-4 w-4 border-r border-b border-white/30 md:right-7" />

        <div className="absolute inset-x-0 top-0 h-full overflow-hidden">
          <div className="animate-scan-line absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-blueprint to-transparent opacity-70 shadow-[0_0_12px_rgba(27,148,183,0.8)]" />
        </div>
      </div>

      <div className="relative z-20 mx-auto flex min-h-[100svh] w-full max-w-[90rem] items-end justify-end px-5 pb-16 sm:px-8 md:items-center md:pb-0 lg:px-10">
        <div className="glass-panel w-full max-w-xl p-7 sm:p-9 md:ml-auto md:max-w-lg lg:max-w-xl">
          <HeroCopy />
        </div>
      </div>
    </section>
  );
}

function HeroCopy() {
  return (
    <div className="flex max-w-xl flex-col items-start text-left">
      <p className="font-mono text-xs font-medium tracking-[0.2em] text-blueprint uppercase">
        CHEMIFOR
      </p>

      <h1 className="mt-4 text-3xl leading-[1.1] font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
        Applied Chemistry
        <br />
        &amp; Engineering
      </h1>

      <p className="mt-5 font-mono text-xs leading-relaxed tracking-wide text-white/70 sm:text-sm">
        For Chemical Safety · Environmental Protection · Sustainability · Process
        Excellence
      </p>

      <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/55">
        Helping engineering and manufacturing organizations improve chemical
        safety, environmental protection, sustainability and manufacturing
        performance through independent technical expertise and practical
        engineering solutions.
      </p>

      <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:items-center">
        <Link
          href="/technical-capabilities"
          className="btn-trigger btn-trigger-primary"
        >
          Explore Technical Capabilities
          <ArrowIcon />
        </Link>
        <Link href="/lets-connect" className="btn-trigger btn-trigger-ghost">
          Let&apos;s Connect
        </Link>
      </div>
    </div>
  );
}

function ManufacturingChange() {
  return (
    <section className="relative overflow-hidden bg-surface py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <div>
          <p className="module-label text-blueprint">The Shift</p>
          <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl md:text-5xl">
            Manufacturing is changing.{" "}
            <span className="text-navy">Chemistry must change too.</span>
          </h2>
          <div className="mt-8 space-y-5 text-sm leading-relaxed text-ink/70 md:text-base">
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
            className="btn-trigger btn-trigger-outline mt-8"
          >
            Know More About CHEMIFOR
            <ArrowIcon />
          </Link>
        </div>

        <div className="relative min-h-[22rem] overflow-hidden rounded-module border border-white/10 bg-navy-instrument md:min-h-[28rem]">
          <div className="module-grid-bg-dark absolute inset-0 opacity-60" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(27,148,183,0.28),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(123,162,42,0.18),transparent_45%)]" />
          <div className="absolute inset-5 flex flex-col justify-between border border-white/10 p-5 md:inset-6 md:p-7">
            <p className="module-label text-blueprint">Engineering Lens</p>
            <p className="max-w-xs text-2xl font-semibold tracking-tight text-white md:text-3xl">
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
    <section className="bg-navy-instrument py-20 text-white md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl">
          <p className="module-label text-safety-lime">Why CHEMIFOR</p>
          <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Why engineering &amp; manufacturing companies choose CHEMIFOR
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/65">
            Every engineering and manufacturing organization faces unique
            technical challenges. CHEMIFOR combines engineering knowledge,
            chemical expertise and practical manufacturing experience to develop
            technically sound, safer and more sustainable solutions.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-module border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item, index) => (
            <div
              key={item.title}
              className="group relative bg-navy-instrument p-6 transition-colors hover:bg-navy-mid md:p-7"
            >
              <span className="module-label text-blueprint/80">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link href="/why-chemifor" className="btn-trigger btn-trigger-primary">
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
    <section className="relative overflow-hidden bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="module-label text-blueprint">Technical Capabilities</p>
            <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl md:text-5xl">
              Engineering expertise across the complete lifecycle of industrial
              process chemicals.
            </h2>
          </div>
          <Link
            href="/technical-capabilities"
            className="btn-trigger btn-trigger-outline shrink-0"
          >
            Explore All Technical Capabilities
            <ArrowIcon />
          </Link>
        </div>

        <div className="relative mt-14">
          <div
            className="module-grid-bg pointer-events-none absolute inset-0 opacity-40"
            aria-hidden
          />
          <div className="relative grid gap-3 md:grid-cols-3">
            {capabilities.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative flex min-h-[14rem] flex-col overflow-hidden rounded-module border border-ink/10 bg-white/90 p-5 transition-all hover:border-blueprint/50 hover:bg-navy-instrument hover:text-white md:p-6 ${item.span}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="module-label text-blueprint transition-colors group-hover:text-safety-lime">
                    {item.code}
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono text-[0.65rem] text-steel-pipe transition-colors group-hover:text-safety-lime">
                    Learn More
                    <ArrowIcon />
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-white md:text-xl">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/55 transition-colors group-hover:text-white/55">
                  {item.body}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="relative overflow-hidden bg-navy-obsidian py-20 text-white md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl">
          <p className="module-label text-safety-lime">Industries We Serve</p>
          <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Where industrial process chemicals shape performance
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/60">
            CHEMIFOR supports engineering and manufacturing organizations where
            industrial process chemicals play a critical role in manufacturing
            performance, product quality, equipment reliability, chemical safety
            and sustainability.
          </p>
        </div>

        <ul className="relative mt-12 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <div
            className="module-grid-bg-dark pointer-events-none absolute inset-0 opacity-50"
            aria-hidden
          />
          {industries.map((industry) => (
            <li key={industry.abbr} className="relative">
              <div className="group flex aspect-square flex-col justify-between rounded-module border border-white/10 bg-navy-instrument/80 p-4 transition-colors hover:border-blueprint/50 hover:bg-navy-mid sm:p-5">
                <span className="font-mono text-2xl font-semibold tracking-tight text-blueprint transition-colors group-hover:text-safety-lime sm:text-3xl">
                  {industry.abbr}
                </span>
                <span className="text-xs leading-snug text-white/65 sm:text-sm">
                  {industry.name}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <Link href="/industries" className="btn-trigger btn-trigger-primary mt-10">
          Explore Industries
          <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}

function ClosingCta() {
  return (
    <section className="relative overflow-hidden bg-navy-instrument py-24 text-white md:py-32">
      <div className="module-grid-bg-dark pointer-events-none absolute inset-0 opacity-40" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(27,148,183,0.2),transparent_50%),radial-gradient(ellipse_at_20%_80%,rgba(123,162,42,0.12),transparent_45%)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-3xl px-5 md:px-8">
        <div className="glass-panel p-8 text-left md:p-10">
          <p className="module-label text-safety-lime">Let&apos;s Connect</p>
          <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
            Let&apos;s build better manufacturing together
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/65">
            Whether your organization is evaluating safer alternatives to hazardous
            chemicals, improving manufacturing processes, developing new products
            or enhancing chemical safety and sustainability, CHEMIFOR would be
            pleased to understand your technical challenges and explore practical
            engineering solutions.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/lets-connect" className="btn-trigger btn-trigger-primary">
              Schedule a Technical Discussion
              <ArrowIcon />
            </Link>
            <Link href="/lets-connect" className="btn-trigger btn-trigger-ghost">
              Let&apos;s Connect
            </Link>
          </div>
        </div>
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

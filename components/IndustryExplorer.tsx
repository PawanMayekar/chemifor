"use client";

import { useState } from "react";
import type { IndustrySector } from "@/lib/pages/industries";

export default function IndustryExplorer({
  sectors,
}: {
  sectors: IndustrySector[];
}) {
  const [active, setActive] = useState(0);
  const current = sectors[active] ?? sectors[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] lg:gap-8">
      <div
        className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
        role="tablist"
        aria-label="Industry sectors"
      >
        {sectors.map((sector, index) => {
          const isActive = index === active;
          return (
            <button
              key={sector.name}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(index)}
              className={`flex min-w-[11.5rem] shrink-0 items-center gap-3 rounded-module border px-3.5 py-3 text-left transition-colors lg:min-w-0 ${
                isActive
                  ? "border-navy bg-navy text-white"
                  : "border-ink/10 bg-white text-ink/70 hover:border-blueprint/40 hover:text-navy"
              }`}
            >
              <span
                className={`font-mono text-sm font-semibold ${
                  isActive ? "text-safety-lime" : "text-blueprint"
                }`}
              >
                {sector.abbr}
              </span>
              <span className="text-sm font-medium leading-snug">
                {sector.name}
              </span>
            </button>
          );
        })}
      </div>

      <article
        role="tabpanel"
        className="rounded-module border border-ink/10 bg-white p-5 shadow-[0_12px_40px_rgba(2,20,33,0.04)] md:p-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="module-label text-blueprint">Industry</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
              {current.name}
            </h3>
          </div>
          <span className="font-mono text-sm text-ink/35">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(sectors.length).padStart(2, "0")}
          </span>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-ink/40 uppercase">
              {current.listLabel}
            </p>
            <ul className="mt-3 space-y-2">
              {current.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-ink/75"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-safety-lime"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-ink/40 uppercase">
              Typical Chemical Applications
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {current.applications.map((item) => (
                <li
                  key={item}
                  className="rounded-module bg-surface px-3 py-2 text-sm font-medium text-ink/70"
                >
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-6 text-xs font-semibold tracking-[0.12em] text-ink/40 uppercase">
              How CHEMIFOR Adds Value
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink/65">
              {current.value}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { letsConnect as content } from "@/lib/pages/lets-connect";

const fieldClass =
  "mt-2 w-full rounded-module border border-ink/12 bg-white px-3.5 py-3 text-sm text-ink outline-none transition-[border-color,box-shadow] placeholder:text-ink/35 focus:border-blueprint focus:shadow-[0_0_0_3px_rgba(27,148,183,0.15)]";

export default function ConnectForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const industry = String(data.get("industry") ?? "").trim();
    const challenge = String(data.get("challenge") ?? "").trim();
    const engagement = String(data.get("engagement") ?? "").trim();

    const subject = encodeURIComponent(
      `Technical discussion request — ${company || name || "CHEMIFOR enquiry"}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company}`,
        `Industry / process: ${industry}`,
        `Preferred engagement: ${engagement}`,
        "",
        "Technical challenge / objective:",
        challenge,
      ].join("\n"),
    );

    window.location.href = `mailto:${content.contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-module border border-safety-lime/30 bg-safety-lime/10 p-6 md:p-8">
        <p className="module-label text-navy">Thank you</p>
        <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink">
          Your email draft is ready
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink/65">
          If your mail app didn&apos;t open, write to{" "}
          <a
            href={`mailto:${content.contact.email}`}
            className="font-medium text-navy underline-offset-2 hover:underline"
          >
            {content.contact.email}
          </a>
          . We treat every enquiry with professionalism and complete
          confidentiality.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="btn-trigger btn-trigger-outline mt-6"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-ink/80">
          Name
          <input
            name="name"
            required
            autoComplete="name"
            className={fieldClass}
            placeholder="Your name"
          />
        </label>
        <label className="block text-sm font-medium text-ink/80">
          Work email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className={fieldClass}
            placeholder="you@company.com"
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-ink/80">
          Company
          <input
            name="company"
            autoComplete="organization"
            className={fieldClass}
            placeholder="Organization name"
          />
        </label>
        <label className="block text-sm font-medium text-ink/80">
          Industry / manufacturing process
          <input
            name="industry"
            className={fieldClass}
            placeholder="e.g. Automotive components, CNC machining"
          />
        </label>
      </div>

      <label className="block text-sm font-medium text-ink/80">
        Preferred engagement
        <select name="engagement" className={fieldClass} defaultValue="">
          <option value="" disabled>
            Select an option
          </option>
          {content.engagement.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-sm font-medium text-ink/80">
        Technical challenge or objective
        <textarea
          name="challenge"
          required
          rows={5}
          className={`${fieldClass} resize-y`}
          placeholder="Share the process context, current chemistry (if any), and what success looks like."
        />
      </label>

      <button type="submit" className="btn-trigger btn-trigger-primary w-full sm:w-auto">
        Start a Technical Conversation
        <ArrowIcon />
      </button>
    </form>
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

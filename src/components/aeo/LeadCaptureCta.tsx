"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  CALCULATOR_PREFILL_EVENT,
  type CalculatorPrefillDetail,
} from "@/components/aeo/InteractiveCalculator";
import { nicheConfig } from "@/config/niche.config";

export function LeadCaptureCta() {
  const { monetization, areaServed } = nicheConfig;
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [city, setCity] = useState(areaServed[0] ?? "Marbella");
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    function onPrefill(event: Event) {
      const customEvent = event as CustomEvent<CalculatorPrefillDetail>;
      if (!customEvent.detail) return;
      if (customEvent.detail.city) setCity(customEvent.detail.city);
      if (customEvent.detail.details) setDetails(customEvent.detail.details);
    }

    window.addEventListener(CALCULATOR_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(CALCULATOR_PREFILL_EVENT, onPrefill);
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");

    if (monetization.webhookUrl) {
      try {
        const res = await fetch(monetization.webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            contact,
            city,
            details,
            sourceUrl: typeof window !== "undefined" ? window.location.href : "",
            timestamp: new Date().toISOString(),
          }),
        });
        if (!res.ok) throw new Error("Webhook error");
        setStatus("sent");
        return;
      } catch {
        setStatus("error");
        return;
      }
    }

    const text = encodeURIComponent(
      `Hello, I would like an Andalusia non-resident inheritance tax review for ${city}.\nName: ${name}\nContact: ${contact}\nEstate details: ${details}`
    );
    window.open(`https://wa.me/${monetization.whatsappNumber}?text=${text}`, "_blank", "noopener");
    setStatus("sent");
  }

  const whatsappDirectUrl = `https://wa.me/${monetization.whatsappNumber}?text=${encodeURIComponent(
    `Hello, I would like an Andalusia non-resident inheritance tax review for ${city}.`
  )}`;

  return (
    <section
      id="consultation"
      className="border-t border-slate-200 bg-slate-50 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid gap-8 lg:grid-cols-12 lg:gap-12 items-start">
        <div className="lg:col-span-5 min-w-0">
          <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)]">
            Private Client Advisory
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            {monetization.ctaTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
            {monetization.ctaSubtitle}
          </p>

          <ul className="mt-6 space-y-3 text-sm text-slate-700">
            <li className="flex items-start gap-2.5">
              <svg
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--theme-accent)]"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Written Modelo 650 tax calculation &amp; 99% bonification eligibility check</span>
            </li>
            <li className="flex items-start gap-2.5">
              <svg
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--theme-accent)]"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Fixed-fee probate, NIE, notary &amp; Land Registry quote upfront</span>
            </li>
            <li className="flex items-start gap-2.5">
              <svg
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--theme-accent)]"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                  clipRule="evenodd"
                />
              </svg>
              <span>6-month statutory deadline &amp; prorogation filing protection</span>
            </li>
          </ul>

          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
              Costa del Sol Jurisdictions Covered
            </p>
            <div className="flex flex-wrap gap-1.5">
              {areaServed.map((area) => (
                <span
                  key={area}
                  className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-slate-600">Prefer immediate messaging?</p>
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)] transition-colors"
            >
              Chat via WhatsApp Advisory Desk
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 min-w-0 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-lg">
          <h3 className="text-lg font-bold text-slate-900">Request a Written Tax &amp; Probate Quote</h3>
          <p className="mt-1 text-xs text-slate-600">
            Confidential inquiry · Bilingual English &amp; Spanish advisers · Response within 24 hours
          </p>

          {status === "sent" ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-slate-900"
            >
              Request received. A bilingual succession specialist covering {city} will contact you within 24 hours.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="min-w-0">
                <label
                  htmlFor="lead-name"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="lead-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--theme-accent)] focus:outline-none"
                />
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="lead-contact"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Email or WhatsApp / Phone
                </label>
                <input
                  id="lead-contact"
                  name="contact"
                  type="text"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+44 7700 900000 or name@email.com"
                  className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--theme-accent)] focus:outline-none"
                />
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="lead-city"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Costa del Sol Municipality
                </label>
                <select
                  id="lead-city"
                  name="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base sm:text-sm text-slate-900 focus:border-[var(--theme-accent)] focus:outline-none"
                >
                  {areaServed.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="lead-details"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Estate Value, Relationship &amp; Residency
                </label>
                <input
                  id="lead-details"
                  name="details"
                  type="text"
                  required
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="e.g. €650k villa, adult child, UK resident"
                  className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--theme-accent)] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-2">
                <p className="text-xs text-slate-600">
                  Confidential · No obligation · Written assessment within 24h
                </p>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="min-h-[44px] w-full sm:w-auto rounded-lg bg-[var(--theme-accent)] px-6 py-2.5 text-sm font-bold text-[var(--theme-accent-text)] shadow-xs hover:bg-[var(--theme-accent-hover)] transition-colors cursor-pointer disabled:opacity-50"
                >
                  {status === "sending" ? "Sending..." : monetization.ctaButtonText}
                </button>
              </div>

              {status === "error" ? (
                <p role="alert" className="sm:col-span-2 text-xs font-medium text-red-700">
                  Submission failed. Please try again or reach out via WhatsApp.
                </p>
              ) : null}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

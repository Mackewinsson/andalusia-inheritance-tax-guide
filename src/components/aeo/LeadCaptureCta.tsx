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

  return (
    <section
      id="consultation"
      className="my-12 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6 shadow-sm"
    >
      <h2 className="text-xl font-bold text-[var(--theme-text)]">{monetization.ctaTitle}</h2>
      <p className="mt-1 text-sm text-[var(--theme-muted)]">{monetization.ctaSubtitle}</p>

      {status === "sent" ? (
        <div className="mt-4 rounded-lg bg-[var(--theme-badge)]/15 border border-[var(--theme-badge)]/30 p-4 text-sm text-[var(--theme-badge)] font-medium">
          Request received. A bilingual succession specialist covering {city} will contact you within 24 hours.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="lead-name"
              className="block text-xs font-semibold text-[var(--theme-muted)] mb-1"
            >
              Full Name
            </label>
            <input
              id="lead-name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sarah Jenkins"
              className="w-full min-h-[44px] rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2.5 text-sm text-[var(--theme-text)] placeholder:text-[var(--theme-muted)]/60 focus:border-[var(--theme-accent)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="lead-contact"
              className="block text-xs font-semibold text-[var(--theme-muted)] mb-1"
            >
              Email or WhatsApp / Phone
            </label>
            <input
              id="lead-contact"
              type="text"
              autoComplete="tel"
              inputMode="tel"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="+44 7700 900000 or name@email.com"
              className="w-full min-h-[44px] rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2.5 text-sm text-[var(--theme-text)] placeholder:text-[var(--theme-muted)]/60 focus:border-[var(--theme-accent)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="lead-city"
              className="block text-xs font-semibold text-[var(--theme-muted)] mb-1"
            >
              Costa del Sol Municipality
            </label>
            <select
              id="lead-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full min-h-[44px] rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2.5 text-sm text-[var(--theme-text)] focus:border-[var(--theme-accent)] focus:outline-none"
            >
              {areaServed.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="lead-details"
              className="block text-xs font-semibold text-[var(--theme-muted)] mb-1"
            >
              Estate Value, Relationship &amp; Residency
            </label>
            <input
              id="lead-details"
              type="text"
              required
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="e.g. €650k villa, adult child, UK resident"
              className="w-full min-h-[44px] rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2.5 text-sm text-[var(--theme-text)] placeholder:text-[var(--theme-muted)]/60 focus:border-[var(--theme-accent)] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs text-[var(--theme-muted)]">
              Confidential · Bilingual English/Spanish advisers · Written assessment within 24h
            </p>
            <button
              type="submit"
              disabled={status === "sending"}
              className="min-h-[44px] w-full sm:w-auto rounded-lg bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-bold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors cursor-pointer disabled:opacity-50"
            >
              {status === "sending" ? "Sending..." : monetization.ctaButtonText}
            </button>
          </div>

          {status === "error" ? (
            <p className="sm:col-span-2 text-xs text-red-400">
              Submission failed. Please try again or reach out via WhatsApp.
            </p>
          ) : null}
        </form>
      )}
    </section>
  );
}

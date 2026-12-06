import type { FaqItem } from "@/types/seo";

interface FaqSectionProps {
  faqs: FaqItem[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  if (faqs.length === 0) return null;

  return (
    <section aria-labelledby="faq-heading" className="grid gap-8 lg:grid-cols-12 items-start">
      <div className="lg:col-span-4 min-w-0">
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)]">
          Succession &amp; ISD Briefing
        </p>
        <h2 id="faq-heading" className="mt-1 text-2xl font-bold text-slate-900">
          Frequently Asked Questions
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          Verified 2026 answers for UK, Irish, EU, and international heirs handling estates across Andalusia and the Costa del Sol.
        </p>
        <a
          href="#consultation"
          className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-2xs hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)] transition-colors"
        >
          Ask a Succession Lawyer
        </a>
      </div>

      <div className="lg:col-span-8 min-w-0 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-xs">
        {faqs.map((faq) => (
          <article key={faq.question} className="p-5 sm:p-6">
            <h3 className="text-base font-bold text-slate-900">{faq.question}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

import Link from "next/link";
import { ComparisonTable } from "@/components/aeo/ComparisonTable";
import { DirectAnswerBox } from "@/components/aeo/DirectAnswerBox";
import { FaqSection } from "@/components/aeo/FaqSection";
import { HowToSteps } from "@/components/aeo/HowToSteps";
import { InteractiveCalculator } from "@/components/aeo/InteractiveCalculator";
import { JsonLd } from "@/components/aeo/JsonLd";
import { LeadCaptureCta } from "@/components/aeo/LeadCaptureCta";
import { nicheConfig } from "@/config/niche.config";
import { getPageBySlug } from "@/data/pages";
import type { NichePageData } from "@/types/seo";

interface NichePageTemplateProps {
  page: NichePageData;
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--theme-accent)]"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function NichePageTemplate({ page }: NichePageTemplateProps) {
  const isHome = page.slug === "";
  const relatedPages = (page.relatedSlugs ?? [])
    .map((slug) => getPageBySlug(slug))
    .filter((p): p is NichePageData => Boolean(p));

  const trustKpis = [
    { value: "99%", label: "Andalusia Bonification" },
    { value: "€1,000,000", label: "Group I & II Allowance" },
    { value: "6 Months", label: "Modelo 650 Window" },
    { value: "Fixed-Fee", label: "Multilingual Probate Desk" },
  ];

  const homeGuarantees = [
    "99% Andalusia Relief Analysis",
    "Bilingual Probate Lawyers",
    "6-Month Modelo 650 Compliance",
  ];

  return (
    <>
      <JsonLd page={page} />
      <main className="w-full max-w-full min-w-0 overflow-x-clip">
        {isHome ? (
          <>
            <section className="bg-gradient-to-b from-amber-50/40 via-white to-white border-b border-slate-200">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 lg:py-16 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 min-w-0">
                  {page.kicker ? (
                    <p className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)] mb-4">
                      {page.kicker}
                    </p>
                  ) : null}

                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                    {page.h1}
                  </h1>

                  <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
                    {nicheConfig.tagline}
                  </p>

                  <p className="mt-2.5 text-sm text-slate-600">
                    By <span className="font-semibold text-slate-900">{nicheConfig.author.name}</span> ·{" "}
                    {nicheConfig.author.role}
                  </p>

                  <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3">
                    <a
                      href="#consultation"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--theme-accent)] px-6 py-3 text-sm font-bold text-[var(--theme-accent-text)] shadow-sm transition-colors hover:bg-[var(--theme-accent-hover)]"
                    >
                      {nicheConfig.monetization.ctaButtonText}
                    </a>
                    <a
                      href="#calculator"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-2xs transition-colors hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)]"
                    >
                      Calculate 2026 ISD Tax
                    </a>
                  </div>

                  <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm font-medium text-slate-700">
                    {homeGuarantees.map((item) => (
                      <li key={item} className="inline-flex items-center gap-2">
                        <CheckIcon />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 min-w-0">
                  <div className="relative">
                    <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-slate-100">
                      <img
                        src="/images/hero.jpg"
                        alt="Costa del Sol private wealth and Spanish succession advisory"
                        width={1344}
                        height={768}
                        fetchPriority="high"
                        className="block w-full h-auto object-cover"
                      />
                    </div>
                    <div className="relative z-10 mt-3 sm:-mt-8 sm:mx-4 rounded-xl border border-slate-200 bg-white/95 backdrop-blur p-3.5 shadow-lg">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--theme-accent)]">
                        2026 Andalusia Regional Regime
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-slate-900">
                        {page.keyMetricBadge ?? "€1,000,000 Allowance + 99% Relief"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-white border-b border-slate-200 py-6">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {trustKpis.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5"
                  >
                    <p className="font-mono text-lg sm:text-xl font-extrabold text-[var(--theme-accent)]">
                      {kpi.value}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-slate-700">{kpi.label}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        ) : (
          <section className="bg-slate-50 border-b border-slate-200 py-8 sm:py-12">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-600">
                <ol className="flex flex-wrap items-center gap-1.5">
                  {page.breadcrumbs.map((crumb, index) => (
                    <li key={crumb.href} className="flex items-center gap-1.5">
                      {index > 0 ? <span aria-hidden="true" className="text-slate-400">/</span> : null}
                      <Link href={crumb.href} className="hover:text-[var(--theme-accent)] transition-colors">
                        {crumb.label}
                      </Link>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                <div className="max-w-3xl min-w-0">
                  {page.kicker ? (
                    <p className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--theme-accent)] mb-3">
                      {page.kicker}
                    </p>
                  ) : null}
                  <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                    {page.h1}
                  </h1>
                  <p className="mt-3 text-xs sm:text-sm text-slate-600">
                    By <span className="font-semibold text-slate-900">{nicheConfig.author.name}</span> ·{" "}
                    {nicheConfig.author.role}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href="#consultation"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-bold text-[var(--theme-accent-text)] shadow-xs hover:bg-[var(--theme-accent-hover)] transition-colors"
                  >
                    {nicheConfig.monetization.ctaButtonText}
                  </a>
                  {page.showCalculator ? (
                    <a
                      href="#calculator"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)] transition-colors"
                    >
                      Calculate ISD Tax
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="bg-white py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <DirectAnswerBox
              directAnswer={page.directAnswer}
              keyMetricBadge={page.keyMetricBadge}
              dateModified={page.dateModified}
            />

            {page.sections && page.sections.length > 0 ? (
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {page.sections.map((sec, idx) => (
                  <article
                    key={sec.heading}
                    className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                  >
                    <div className="mb-4 flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-200 bg-amber-50 font-mono text-xs font-extrabold text-[var(--theme-accent)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h2 className="text-xl font-bold text-slate-900 leading-snug">{sec.heading}</h2>
                    </div>

                    <div className="space-y-3">
                      {sec.paragraphs.map((p) => (
                        <p key={p} className="text-sm sm:text-base leading-relaxed text-slate-600">
                          {p}
                        </p>
                      ))}
                    </div>

                    {sec.bullets && sec.bullets.length > 0 ? (
                      <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-700">
                        {sec.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5">
                            <CheckIcon />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        {page.showCalculator || page.comparisonTable ? (
          <section className="bg-slate-50 border-y border-slate-200 py-12">
            <div className="mx-auto max-w-6xl min-w-0 px-4 sm:px-6 space-y-10">
              {page.showCalculator ? <InteractiveCalculator /> : null}
              {page.comparisonTable ? <ComparisonTable table={page.comparisonTable} /> : null}
            </div>
          </section>
        ) : null}

        {page.howTo || page.faqs.length > 0 ? (
          <section className="bg-white py-12">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
              {page.howTo ? (
                <HowToSteps title={page.howTo.title} steps={page.howTo.steps} />
              ) : null}
              <FaqSection faqs={page.faqs} />
            </div>
          </section>
        ) : null}

        <LeadCaptureCta />

        {relatedPages.length > 0 ? (
          <section className="bg-white border-t border-slate-200 py-10">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)] mb-4">
                Related Guides &amp; Jurisdictions
              </h2>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {relatedPages.map((rel) => (
                  <li key={rel.slug}>
                    <Link
                      href={`/${rel.slug}/`}
                      className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-sm font-semibold text-slate-900 shadow-2xs hover:border-[var(--theme-accent)] hover:bg-slate-50 transition-colors"
                    >
                      <span>{rel.h1}</span>
                      <span className="mt-3 text-xs font-bold text-[var(--theme-accent)]">
                        Read guide &rarr;
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}
      </main>
    </>
  );
}

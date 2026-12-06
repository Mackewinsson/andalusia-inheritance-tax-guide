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

  return (
    <>
      <JsonLd page={page} />
      {isHome ? (
        <section className="relative overflow-hidden border-b border-[var(--theme-border)] bg-[#080C14]">
          <img
            src="/images/hero.jpg"
            alt="Costa del Sol private wealth and Spanish succession advisory"
            width={1344}
            height={768}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#080C14]/95 via-[#080C14]/88 to-[#080C14]/70"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#080C14] via-transparent to-[#080C14]/45"
          />

          <div className="relative mx-auto w-full max-w-5xl px-4 py-12 sm:py-16 lg:py-20">
            <div className="max-w-3xl">
              {page.kicker ? (
                <p className="inline-flex items-center gap-2 rounded-full border border-[var(--theme-accent)]/40 bg-[var(--theme-accent)]/12 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)] mb-4">
                  {page.kicker}
                </p>
              ) : null}

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                {page.h1}
              </h1>

              <p className="mt-3.5 text-sm text-slate-300 leading-relaxed">
                By <span className="font-semibold text-white">{nicheConfig.author.name}</span> ·{" "}
                {nicheConfig.author.role}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
                <a
                  href="#consultation"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--theme-accent)] px-6 py-3 text-sm font-extrabold text-[var(--theme-accent-text)] shadow-lg transition-colors hover:bg-[var(--theme-accent-hover)]"
                >
                  {nicheConfig.monetization.ctaButtonText}
                </a>
                <a
                  href="#calculator"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:border-[var(--theme-accent)] hover:bg-white/15"
                >
                  Calculate 2026 ISD Tax
                </a>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {trustKpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl border border-white/15 bg-[#0F1624]/85 px-4 py-3 backdrop-blur-md"
                >
                  <p className="font-mono text-base sm:text-lg font-extrabold text-[var(--theme-accent)]">
                    {kpi.value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-slate-300">{kpi.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:py-10">
        {!isHome ? (
          <>
            <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[var(--theme-muted)]">
              <ol className="flex flex-wrap items-center gap-1.5">
                {page.breadcrumbs.map((crumb, index) => (
                  <li key={crumb.href} className="flex items-center gap-1.5">
                    {index > 0 ? <span className="opacity-50">/</span> : null}
                    <Link href={crumb.href} className="hover:text-[var(--theme-text)] transition-colors">
                      {crumb.label}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>

            <header className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)]/70 p-6 sm:p-7">
              {page.kicker ? (
                <p className="inline-flex items-center rounded-full border border-[var(--theme-accent)]/35 bg-[var(--theme-accent)]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--theme-accent)] mb-3">
                  {page.kicker}
                </p>
              ) : null}
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--theme-text)] leading-tight">
                {page.h1}
              </h1>
              <p className="mt-3 text-xs text-[var(--theme-muted)]">
                By <span className="font-semibold text-[var(--theme-text)]">{nicheConfig.author.name}</span> ·{" "}
                {nicheConfig.author.role}
              </p>
            </header>
          </>
        ) : null}

        <DirectAnswerBox
          directAnswer={page.directAnswer}
          keyMetricBadge={page.keyMetricBadge}
          dateModified={page.dateModified}
        />

        {page.comparisonTable ? <ComparisonTable table={page.comparisonTable} /> : null}

        {page.showCalculator ? <InteractiveCalculator /> : null}

        {page.sections?.map((sec) => (
          <section key={sec.heading} className="my-8 space-y-3">
            <h2 className="text-2xl font-bold text-[var(--theme-text)]">{sec.heading}</h2>
            {sec.paragraphs.map((p) => (
              <p key={p} className="text-base leading-relaxed text-[var(--theme-muted)]">
                {p}
              </p>
            ))}
            {sec.bullets ? (
              <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-[var(--theme-muted)] marker:text-[var(--theme-accent)]">
                {sec.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        {page.howTo ? (
          <HowToSteps title={page.howTo.title} steps={page.howTo.steps} />
        ) : null}

        <FaqSection faqs={page.faqs} />

        <LeadCaptureCta />

        {relatedPages.length > 0 ? (
          <section className="my-8 border-t border-[var(--theme-border)] pt-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--theme-muted)] mb-3">
              Related Guides
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {relatedPages.map((rel) => (
                <li key={rel.slug}>
                  <Link
                    href={`/${rel.slug}/`}
                    className="block rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-4 text-sm font-semibold text-[var(--theme-text)] hover:border-[var(--theme-accent)] hover:bg-[var(--theme-surface-hover)] transition-colors"
                  >
                    {rel.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </main>
    </>
  );
}

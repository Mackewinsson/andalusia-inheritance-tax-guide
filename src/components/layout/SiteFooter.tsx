import Link from "next/link";
import { nicheConfig } from "@/config/niche.config";
import { nichePages } from "@/data/pages";

export function SiteFooter() {
  const guidePages = nichePages.filter((p) => !p.slug.startsWith("areas/"));
  const areaPages = nichePages.filter((p) => p.slug.startsWith("areas/"));

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50 pt-12 pb-24 md:pb-10 text-sm text-slate-600">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="min-w-0">
            <p className="font-extrabold text-base text-slate-900">{nicheConfig.brandName}</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              {nicheConfig.description}
            </p>
            <p className="mt-3 text-xs font-medium text-slate-700">
              Jurisdictions: {nicheConfig.areaServed.join(" · ")}
            </p>
          </div>

          <div className="min-w-0">
            <p className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-3">
              Guides &amp; Calculator
            </p>
            <ul className="space-y-2 text-xs">
              {guidePages.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}/`}
                    className="text-slate-600 hover:text-[var(--theme-accent)] underline-offset-4 hover:underline transition-colors"
                  >
                    {p.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <p className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-3">
              Costa del Sol Probate
            </p>
            <ul className="space-y-2 text-xs">
              {areaPages.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}/`}
                    className="text-slate-600 hover:text-[var(--theme-accent)] underline-offset-4 hover:underline transition-colors"
                  >
                    {p.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <p className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-3">
              Private Client Desk
            </p>
            <p className="text-xs leading-relaxed text-slate-600">
              {nicheConfig.monetization.ctaSubtitle}
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href="#consultation"
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[var(--theme-accent)] px-4 py-2 text-xs font-bold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors"
              >
                {nicheConfig.monetization.ctaButtonText}
              </a>
              <Link
                href="/calculator/andalusia-inheritance-tax-non-residents/"
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)] transition-colors"
              >
                2026 Tax Calculator
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>© 2026 {nicheConfig.brandName}. Independent Spanish succession &amp; non-resident ISD resource.</p>
          <p>Information reflects 2026 Andalusia &amp; State ISD rules · Not formal legal advice until engagement.</p>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { LeadCaptureCta } from "@/components/aeo/LeadCaptureCta";
import { nicheConfig } from "@/config/niche.config";
import { nichePages } from "@/data/pages";
import { getCanonicalUrl } from "@/lib/seo";

const blogTitle = "Andalusia Inheritance Tax Blog & Probate Guides (2026)";
const blogDescription =
  "Practical 2026 articles for UK, EU, and international heirs inheriting property in Andalusia and the Costa del Sol: probate timelines, double taxation, Modelo 650 recovery, and Marbella sales.";
const canonicalUrl = getCanonicalUrl("blog");

export const metadata: Metadata = {
  title: blogTitle,
  description: blogDescription,
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: nicheConfig.locale,
    url: canonicalUrl,
    siteName: nicheConfig.brandName,
    title: blogTitle,
    description: blogDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: blogTitle,
    description: blogDescription,
  },
};

export default function BlogIndexPage() {
  const blogPosts = nichePages.filter((page) => page.slug.startsWith("blog/"));

  return (
    <main className="w-full max-w-full min-w-0 overflow-x-clip bg-white">
      <section className="bg-slate-50 border-b border-slate-200 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-600">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-[var(--theme-accent)] transition-colors">
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <span aria-hidden="true" className="text-slate-400">
                  /
                </span>
                <span className="font-semibold text-slate-900">Blog</span>
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-3xl min-w-0">
              <p className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--theme-accent)] mb-3">
                Cross-Border Succession Briefings · 2026
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Andalusia inheritance tax &amp; non-resident probate blog
              </h1>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                In-depth tax briefings, deadline recovery guides, and Costa del Sol probate timelines written for British, Irish, EU, and international heirs.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#consultation"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-bold text-[var(--theme-accent-text)] shadow-xs hover:bg-[var(--theme-accent-hover)] transition-colors"
              >
                {nicheConfig.monetization.ctaButtonText}
              </a>
              <Link
                href="/calculator/andalusia-inheritance-tax-non-residents/"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)] transition-colors"
              >
                Open 2026 ISD Calculator
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-colors hover:border-[var(--theme-accent)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    {post.kicker ? (
                      <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[var(--theme-accent)]">
                        {post.kicker}
                      </span>
                    ) : null}
                    <time
                      dateTime={post.dateModified}
                      className="font-mono text-xs text-slate-500"
                    >
                      Updated {post.dateModified}
                    </time>
                  </div>

                  <h2 className="text-xl font-bold text-slate-900 leading-snug">
                    <Link
                      href={`/${post.slug}/`}
                      className="hover:text-[var(--theme-accent)] transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h2>

                  {post.keyMetricBadge ? (
                    <p className="mt-2.5 font-mono text-xs font-semibold text-[var(--theme-accent)]">
                      {post.keyMetricBadge}
                    </p>
                  ) : null}

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {post.directAnswer}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <Link
                    href={`/${post.slug}/`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--theme-accent)] hover:text-[var(--theme-accent-hover)] transition-colors"
                  >
                    Read full briefing <span aria-hidden="true">&rarr;</span>
                  </Link>
                  {post.showCalculator ? (
                    <span className="text-xs font-medium text-slate-500">
                      Includes ISD calculator
                    </span>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LeadCaptureCta />
    </main>
  );
}

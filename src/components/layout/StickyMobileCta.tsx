import { nicheConfig } from "@/config/niche.config";

export function StickyMobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md shadow-[0_-4px_20px_rgba(15,23,42,0.06)] md:hidden pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-slate-900">
            Andalusia ISD Review
          </p>
          <p className="truncate text-[11px] text-slate-600">
            99% relief check · 24h written quote
          </p>
        </div>
        <a
          href="#consultation"
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg bg-[var(--theme-accent)] px-4 py-2 text-xs font-bold text-[var(--theme-accent-text)] shadow-xs transition-colors hover:bg-[var(--theme-accent-hover)] whitespace-nowrap"
        >
          {nicheConfig.monetization.ctaButtonText === "Get a tailored legal quote"
            ? "Request Review"
            : nicheConfig.monetization.ctaButtonText}
        </a>
      </div>
    </div>
  );
}

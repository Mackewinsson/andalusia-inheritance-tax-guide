import { nicheConfig } from "@/config/niche.config";

export function StickyMobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--theme-border)] bg-[var(--theme-bg)]/95 backdrop-blur-xl md:hidden pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2.5">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-[var(--theme-text)]">
            Andalusia ISD Review
          </p>
          <p className="truncate text-[11px] text-[var(--theme-muted)]">
            99% relief check · 24h written quote
          </p>
        </div>
        <a
          href="#consultation"
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-[var(--theme-accent)] px-4 py-2 text-xs font-extrabold text-[var(--theme-accent-text)] shadow-sm transition-colors hover:bg-[var(--theme-accent-hover)] whitespace-nowrap"
        >
          {nicheConfig.monetization.ctaButtonText === "Get a tailored legal quote"
            ? "Request Review"
            : nicheConfig.monetization.ctaButtonText}
        </a>
      </div>
    </div>
  );
}

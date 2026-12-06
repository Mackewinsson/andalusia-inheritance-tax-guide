"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { nicheConfig } from "@/config/niche.config";

function getBrandInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export function SiteHeader() {
  const initials = getBrandInitials(nicheConfig.brandName);
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    function handlePointerDown(event: MouseEvent | TouchEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [isOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full backdrop-blur-xl bg-[var(--theme-bg)]/90 border-b border-[var(--theme-border)] transition-all"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 group">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--theme-accent)] to-[var(--theme-accent-hover)] text-sm font-black text-[var(--theme-accent-text)] shadow-sm transition-transform group-hover:scale-105">
            {initials}
          </span>
          <span className="truncate text-sm sm:text-base font-extrabold tracking-tight text-[var(--theme-text)]">
            {nicheConfig.brandName}
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-5 text-xs font-medium text-[var(--theme-muted)]"
        >
          {nicheConfig.navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-[var(--theme-text)] transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#consultation"
            className="hidden md:inline-flex min-h-[40px] items-center justify-center rounded-full bg-[var(--theme-accent)] px-4 py-2 text-xs font-extrabold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors whitespace-nowrap"
          >
            Request Review
          </a>

          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="mobile-nav-panel"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] hover:border-[var(--theme-accent)] transition-colors cursor-pointer"
          >
            {isOpen ? (
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {isOpen ? (
        <div
          id="mobile-nav-panel"
          className="md:hidden border-t border-[var(--theme-border)] bg-[var(--theme-surface)] px-4 py-3 shadow-xl"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {nicheConfig.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-semibold text-[var(--theme-text)] hover:bg-[var(--theme-surface-hover)] hover:text-[var(--theme-accent)] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 pt-3 border-t border-[var(--theme-border)]">
            <a
              href="#consultation"
              onClick={() => setIsOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center rounded-full bg-[var(--theme-accent)] px-4 py-2.5 text-sm font-extrabold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors"
            >
              Request Review
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

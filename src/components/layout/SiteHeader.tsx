"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nicheConfig } from "@/config/niche.config";

function getBrandInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

export function SiteHeader() {
  const initials = getBrandInitials(nicheConfig.brandName);
  const pathname = normalizePath(usePathname() ?? "/");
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
    <header ref={headerRef} className="sticky top-0 z-50 w-full">
      <div className="hidden sm:block bg-slate-900 text-slate-200 text-xs py-2">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <p className="min-w-0 truncate">
            {nicheConfig.author.role} · Marbella · Estepona · Málaga
          </p>
          <div className="flex shrink-0 items-center gap-3">
            <span className="text-slate-300">Written Assessment in 24h</span>
            <span aria-hidden="true" className="text-slate-600">|</span>
            <a
              href="#consultation"
              className="font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-4 transition-colors"
            >
              Request Review
            </a>
          </div>
        </div>
      </div>

      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 py-3">
          <Link href="/" className="flex min-w-0 items-center gap-2.5 group">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--theme-accent)] text-sm font-black text-[var(--theme-accent-text)] shadow-xs transition-colors group-hover:bg-[var(--theme-accent-hover)]">
              {initials}
            </span>
            <span className="truncate text-sm sm:text-base font-extrabold tracking-tight text-slate-900">
              {nicheConfig.brandName}
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-5"
          >
            {nicheConfig.navLinks.map((item) => {
              const isCurrent = pathname === normalizePath(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={
                    isCurrent
                      ? "text-sm font-bold text-[var(--theme-accent)] underline decoration-2 underline-offset-8 whitespace-nowrap"
                      : "text-sm font-semibold text-slate-600 hover:text-[var(--theme-accent)] transition-colors whitespace-nowrap"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#consultation"
              className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[var(--theme-accent)] px-4 py-2 text-xs sm:text-sm font-bold text-[var(--theme-accent-text)] shadow-xs hover:bg-[var(--theme-accent-hover)] transition-colors whitespace-nowrap"
            >
              Request Review
            </a>

            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls="mobile-nav-panel"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setIsOpen((prev) => !prev)}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)] transition-colors cursor-pointer"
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
      </div>

      {isOpen ? (
        <div
          id="mobile-nav-panel"
          className="lg:hidden border-b border-slate-200 bg-white px-4 py-3 shadow-lg"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {nicheConfig.navLinks.map((item) => {
              const isCurrent = pathname === normalizePath(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  className={
                    isCurrent
                      ? "flex min-h-[44px] items-center rounded-lg bg-amber-50 px-3 text-sm font-bold text-[var(--theme-accent)]"
                      : "flex min-h-[44px] items-center rounded-lg px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[var(--theme-accent)] transition-colors"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-3 pt-3 border-t border-slate-200">
            <a
              href="#consultation"
              onClick={() => setIsOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[var(--theme-accent)] px-4 py-2.5 text-sm font-bold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors"
            >
              Request Review
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

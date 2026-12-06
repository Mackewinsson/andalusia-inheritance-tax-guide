import type { HowToStep } from "@/types/seo";

interface HowToStepsProps {
  title: string;
  steps: HowToStep[];
}

export function HowToSteps({ title, steps }: HowToStepsProps) {
  return (
    <section>
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)]">
          Step-by-Step Procedure
        </p>
        <h2 className="mt-1 text-2xl font-bold text-slate-900">{title}</h2>
      </div>
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li
            key={step.name}
            className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-5 shadow-2xs"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--theme-accent)] text-xs font-extrabold text-[var(--theme-accent-text)]">
                {index + 1}
              </span>
              {step.duration ? (
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                  {step.duration}
                </span>
              ) : null}
            </div>
            <h3 className="text-base font-bold text-slate-900 leading-snug">{step.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

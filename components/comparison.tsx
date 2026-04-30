import { Check, X } from "lucide-react";

const rows = [
  {
    feature: "Action item tracked to deployment",
    us: true,
    them: false,
  },
  {
    feature: "Recurring root cause detection",
    us: true,
    them: false,
  },
  {
    feature: "Auto-escalation of stale fixes",
    us: true,
    them: false,
  },
  {
    feature: "Reliability trend dashboard",
    us: true,
    them: false,
  },
];

export function Comparison() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-green">
            Why Closelog
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            The postmortem is the starting line, not the finish
          </h2>
          <p className="mt-4 text-zinc-400">
            FireHydrant and Rootly treat the postmortem document as the finish line. Closelog starts where they stop.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl overflow-hidden rounded-xl border border-brand-border">
          {/* Header */}
          <div className="grid grid-cols-3 bg-brand-surface-light">
            <div className="p-4" />
            <div className="border-l border-brand-border p-4 text-center">
              <span className="text-sm font-semibold text-brand-green">Closelog</span>
            </div>
            <div className="border-l border-brand-border p-4 text-center">
              <span className="text-sm font-semibold text-zinc-500">Status Quo</span>
            </div>
          </div>

          {/* Rows */}
          {rows.map((row, i) => (
            <div
              key={row.feature}
              className={`grid grid-cols-3 border-t border-brand-border ${
                i % 2 === 0 ? "bg-brand-charcoal" : "bg-brand-surface"
              }`}
            >
              <div className="flex items-center p-4">
                <span className="text-sm text-zinc-300">{row.feature}</span>
              </div>
              <div className="flex items-center justify-center border-l border-brand-border p-4">
                {row.us ? (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-green/15">
                    <Check className="h-4 w-4 text-brand-green" />
                  </div>
                ) : (
                  <X className="h-4 w-4 text-zinc-600" />
                )}
              </div>
              <div className="flex items-center justify-center border-l border-brand-border p-4">
                {row.them ? (
                  <Check className="h-4 w-4 text-brand-green" />
                ) : (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-800">
                    <X className="h-4 w-4 text-zinc-600" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

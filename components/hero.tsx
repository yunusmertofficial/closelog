import { WaitlistForm } from "@/components/waitlist-form";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-green/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-surface px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-brand-green animate-pulse" />
            <span className="text-xs font-medium text-zinc-400">Now accepting early access signups</span>
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
            Postmortems don&apos;t prevent incidents.{" "}
            <span className="text-brand-green">Completed action items do.</span>
          </h1>

          <p className="mt-6 text-base leading-relaxed text-zinc-400 sm:text-lg md:text-xl">
            70% of postmortem action items never get completed — and the same incidents keep waking your team at 3 AM. Closelog is the closed-loop system that tracks every action item from postmortem to pull request, detects recurring root causes, and auto-escalates stale fixes before they become repeat outages.
          </p>

          <p className="mt-4 text-sm font-medium text-zinc-300 sm:text-base">
            Stop writing postmortems nobody reads. Start proving your team is actually getting better.
          </p>

          <div className="mt-10">
            <WaitlistForm location="hero" className="mx-auto max-w-lg" />
          </div>

          <p className="mt-4 text-xs text-zinc-500">
            Free for small teams. No credit card required.
          </p>
        </div>
      </div>
    </section>
  );
}

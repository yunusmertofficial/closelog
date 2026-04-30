import { ArrowRight, GitPullRequest, Radar, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: GitPullRequest,
    step: "01",
    title: "Auto-link action items to real work",
    description:
      "Every postmortem action item connects to a Jira or Linear ticket. Closelog monitors PR merges and deploys — an item is only 'done' when the fix ships to production, not when someone clicks a checkbox.",
  },
  {
    icon: Radar,
    step: "02",
    title: "Detect recurring root causes",
    description:
      "When a new incident matches a previous root cause pattern, Closelog instantly surfaces the incomplete action items from that prior postmortem and calculates the cost of delay.",
  },
  {
    icon: TrendingUp,
    step: "03",
    title: "Prove reliability is improving",
    description:
      "A living dashboard that shows leadership exactly how your team's reliability posture is trending — action item completion rates, recurring incident rates, and mean-time-to-fix-permanently.",
  },
];

export function Solution() {
  return (
    <section id="solution" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-green">
            The solution
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            The post-postmortem platform
          </h2>
          <p className="mt-4 text-zinc-400">
            Closelog treats the postmortem as the starting line — because an unfinished action item is just a future incident waiting to happen.
          </p>
        </div>

        <div className="mt-16 space-y-12 md:space-y-0 md:grid md:grid-cols-3 md:gap-8">
          {steps.map((s) => (
            <div key={s.step} className="relative">
              <div className="mb-5 flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-green/10">
                  <s.icon className="h-5 w-5 text-brand-green" />
                </div>
                <span className="text-xs font-mono font-bold text-brand-green/60">
                  STEP {s.step}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {s.description}
              </p>
            </div>
          ))}
        </div>

        {/* Visual: simple flow diagram placeholder */}
        <div className="mt-20 rounded-2xl border border-brand-border bg-brand-surface p-8 md:p-12">
          <div className="flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
            {["Incident", "Postmortem", "Action Items", "PR / Deploy", "Verified Fix"].map(
              (label, i) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-green/30 bg-brand-green/5">
                    <span className="text-xs font-bold text-brand-green">{i + 1}</span>
                  </div>
                  <span className="text-sm font-medium text-zinc-300">{label}</span>
                  {i < 4 && (
                    <ArrowRight className="hidden h-4 w-4 text-brand-green/40 md:block" />
                  )}
                </div>
              )
            )}
          </div>
          <p className="mt-6 text-center text-xs text-zinc-500">
            Closelog tracks every step — nothing falls through the cracks.
          </p>
        </div>
      </div>
    </section>
  );
}

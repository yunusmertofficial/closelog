import { Link2, Brain, Network } from "lucide-react";

const features = [
  {
    icon: Link2,
    badge: "Core",
    title: "Closed-loop action tracking",
    description:
      "Every postmortem action item auto-links to Jira/Linear tickets, monitors PR merges and deploys, and marks items truly 'done' only when the fix ships to production — not when someone clicks a checkbox.",
  },
  {
    icon: Brain,
    badge: "Intelligence",
    title: "Recurrence radar",
    description:
      "AI detects when a new incident matches a previous root cause pattern, instantly surfaces incomplete action items from that prior postmortem, and calculates the dollar cost of not having completed the fix.",
  },
  {
    icon: Network,
    badge: "Platform",
    title: "Incident knowledge graph",
    description:
      "Cross-links root causes, services, teams, and fixes into a searchable reliability history that grows with every postmortem and becomes more valuable over time.",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-brand-surface py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-green">
            Features
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Built for teams that are done repeating failures
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-xl border border-brand-border bg-brand-charcoal p-8 transition-all hover:border-brand-green/30 hover:shadow-lg hover:shadow-brand-green/5"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-green/10 transition-colors group-hover:bg-brand-green/20">
                  <f.icon className="h-5 w-5 text-brand-green" />
                </div>
                <span className="rounded-full border border-brand-green/20 bg-brand-green/5 px-3 py-1 text-xs font-medium text-brand-green">
                  {f.badge}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

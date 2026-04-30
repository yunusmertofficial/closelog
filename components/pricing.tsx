import { Check } from "lucide-react";
import { trackEvent } from "@/lib/plausible";

const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "For small teams getting started with action item tracking.",
    features: [
      "Up to 10 postmortems/month",
      "Action item tracking",
      "Jira & Linear integration",
      "Basic dashboard",
    ],
    cta: "Join Waitlist",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/seat/month",
    description: "For teams serious about never repeating the same incident.",
    features: [
      "Unlimited postmortems",
      "Recurrence radar (AI)",
      "Incident knowledge graph",
      "Auto-escalation rules",
      "Reliability trend reports",
      "Slack & PagerDuty integration",
    ],
    cta: "Join Waitlist",
    highlighted: true,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-green">
            Pricing
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-zinc-400">
            Start free. Upgrade when your team is ready to close the loop on every incident.
          </p>
        </div>

        <div className="mt-16 grid items-start gap-8 md:grid-cols-2">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl border p-8 md:p-10 ${
                tier.highlighted
                  ? "border-brand-green/40 bg-brand-surface shadow-xl shadow-brand-green/5"
                  : "border-brand-border bg-brand-surface"
              }`}
            >
              {tier.highlighted && (
                <span className="mb-6 inline-block rounded-full bg-brand-green/10 px-3 py-1 text-xs font-semibold text-brand-green">
                  Most popular
                </span>
              )}
              <h3 className="text-xl font-bold text-white">{tier.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">{tier.price}</span>
                <span className="text-sm text-zinc-500">{tier.period}</span>
              </div>
              <p className="mt-4 text-sm text-zinc-400">{tier.description}</p>

              <a
                href="#cta"
                className={`mt-8 block rounded-lg py-3 text-center text-sm font-semibold transition-colors ${
                  tier.highlighted
                    ? "bg-brand-green text-brand-charcoal hover:bg-brand-green-dark"
                    : "border border-brand-border bg-brand-surface-light text-white hover:border-brand-green/30"
                }`}
              >
                {tier.cta}
              </a>

              <ul className="mt-8 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                    <span className="text-sm text-zinc-300">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

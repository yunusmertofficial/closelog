import { AlertTriangle, RefreshCw, FileQuestion } from "lucide-react";

const pains = [
  {
    icon: FileQuestion,
    title: "Action items vanish after the meeting",
    description:
      "You write thorough postmortems, assign action items, and then... nothing. They rot in a doc no one reopens. The same fix gets promised three times across three incidents.",
  },
  {
    icon: RefreshCw,
    title: "The same root cause hits you again",
    description:
      '"Didn\'t we already fix this?" Leadership keeps asking, and you keep not having a good answer. Without tracking, there\'s no way to know which fixes actually shipped.',
  },
  {
    icon: AlertTriangle,
    title: "No proof your team is improving",
    description:
      "You can\'t show whether your reliability posture is getting better or worse. Postmortems pile up, but there\'s no data connecting effort to outcomes.",
  },
];

export function Problem() {
  return (
    <section id="problem" className="bg-brand-surface py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-green">
            The problem
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Postmortems are where good intentions go to die
          </h2>
          <p className="mt-4 text-zinc-400">
            Your team runs a solid incident response. But once the postmortem doc is filed, accountability evaporates.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {pains.map((p) => (
            <div
              key={p.title}
              className="rounded-xl border border-brand-border bg-brand-charcoal p-8 transition-colors hover:border-brand-green/20"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-red-500/10">
                <p.icon className="h-5 w-5 text-red-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

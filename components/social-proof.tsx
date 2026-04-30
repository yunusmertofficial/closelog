"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Users, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "We ran the same postmortem three times before we realized nobody ever did the action items.",
    author: "SRE Lead",
    company: "Series B SaaS",
  },
  {
    quote: "Leadership kept asking if things were improving. We had postmortems but zero data.",
    author: "Engineering Manager",
    company: "100-person startup",
  },
];

export function SocialProof() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    async function fetchCount() {
      const { count: c } = await supabase
        .from("waitlist")
        .select("*", { count: "exact", head: true });
      if (c !== null) setCount(c);
    }
    fetchCount();
  }, []);

  return (
    <section className="bg-brand-surface py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-green">
            Join the movement
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Teams tired of repeat incidents
          </h2>
        </div>

        {/* Counter */}
        {count !== null && count > 0 && (
          <div className="mt-12 flex justify-center">
            <div className="inline-flex items-center gap-3 rounded-full border border-brand-green/20 bg-brand-green/5 px-6 py-3">
              <Users className="h-5 w-5 text-brand-green" />
              <span className="text-sm text-zinc-300">
                <span className="font-semibold text-white">{count.toLocaleString()}</span>{" "}
                engineers on the waitlist
              </span>
            </div>
          </div>
        )}

        {/* Testimonials */}
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="rounded-xl border border-brand-border bg-brand-charcoal p-8"
            >
              <Quote className="mb-4 h-6 w-6 text-brand-green/30" />
              <p className="text-base leading-relaxed text-zinc-300">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-brand-surface-light" />
                <div>
                  <p className="text-sm font-medium text-white">{t.author}</p>
                  <p className="text-xs text-zinc-500">{t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

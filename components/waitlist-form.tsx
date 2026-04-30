"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { getUTMParams } from "@/lib/utm";
import { trackEvent } from "@/lib/plausible";

interface WaitlistFormProps {
  location: string;
  className?: string;
}

export function WaitlistForm({ location, className = "" }: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "duplicate" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    const utm = getUTMParams();

    const { error } = await supabase.from("waitlist").insert({
      email,
      utm_source: utm.utm_source,
      utm_medium: utm.utm_medium,
      utm_campaign: utm.utm_campaign,
      utm_content: utm.utm_content,
    });

    if (error) {
      if (error.code === "23505") {
        setStatus("duplicate");
        trackEvent("email_duplicate", { location });
      } else {
        setStatus("error");
      }
      return;
    }

    setStatus("success");
    trackEvent("email_submitted", { location });
    setEmail("");
  }

  if (status === "success") {
    return (
      <div className={`flex items-center gap-2 rounded-lg border border-brand-green/30 bg-brand-green/10 px-4 py-3 ${className}`}>
        <svg className="h-5 w-5 shrink-0 text-brand-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        <span className="text-sm text-brand-green">You&apos;re on the list. We&apos;ll be in touch.</span>
      </div>
    );
  }

  if (status === "duplicate") {
    return (
      <div className={`flex items-center gap-2 rounded-lg border border-yellow-500/30 bg-yellow-500/10 px-4 py-3 ${className}`}>
        <span className="text-sm text-yellow-400">You&apos;re already on the list — we haven&apos;t forgotten you.</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <input
        type="email"
        required
        placeholder="you@company.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="h-12 flex-1 rounded-lg border border-brand-border bg-brand-surface px-4 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-brand-green/50 focus:ring-1 focus:ring-brand-green/25"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="h-12 shrink-0 rounded-lg bg-brand-green px-6 text-sm font-semibold text-brand-charcoal transition-all hover:bg-brand-green-dark disabled:opacity-60"
      >
        {status === "loading" ? "Joining..." : "Join the Waitlist"}
      </button>
      {status === "error" && (
        <p className="text-sm text-red-400 sm:absolute sm:mt-14">Something went wrong. Try again.</p>
      )}
    </form>
  );
}

"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { trackEvent } from "@/lib/plausible";

export function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#problem", label: "Problem" },
    { href: "#solution", label: "Solution" },
    { href: "#features", label: "Features" },
    { href: "#pricing", label: "Pricing" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-brand-border/50 bg-brand-charcoal/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-green">
            <span className="text-sm font-bold text-brand-charcoal">C</span>
          </div>
          <span className="text-lg font-semibold text-white">Closelog</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-zinc-400 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#cta"
            onClick={() => trackEvent("cta_clicked", { location: "nav" })}
            className="rounded-lg bg-brand-green px-4 py-2 text-sm font-medium text-brand-charcoal transition-colors hover:bg-brand-green-dark"
          >
            Join Waitlist
          </a>
        </div>

        <button
          className="text-zinc-400 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-brand-border/50 bg-brand-charcoal px-6 py-4 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm text-zinc-400 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#cta"
            onClick={() => {
              setOpen(false);
              trackEvent("cta_clicked", { location: "nav_mobile" });
            }}
            className="mt-2 block rounded-lg bg-brand-green px-4 py-2 text-center text-sm font-medium text-brand-charcoal"
          >
            Join Waitlist
          </a>
        </div>
      )}
    </nav>
  );
}

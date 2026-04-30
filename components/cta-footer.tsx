import { WaitlistForm } from "@/components/waitlist-form";

export function CTAFooter() {
  return (
    <section id="cta" className="relative overflow-hidden bg-brand-surface py-24 md:py-32">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 bottom-0 h-[400px] w-[600px] -translate-x-1/2 translate-y-1/2 rounded-full bg-brand-green/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Stop writing postmortems nobody reads
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Join the waitlist and be first to close the loop on your team&apos;s action items.
          </p>

          <div className="mt-10">
            <WaitlistForm location="footer" className="mx-auto max-w-lg" />
          </div>

          <p className="mt-4 text-xs text-zinc-500">
            Free for small teams. No credit card required.
          </p>
        </div>

        {/* Footer */}
        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-brand-border pt-8 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-green">
              <span className="text-xs font-bold text-brand-charcoal">C</span>
            </div>
            <span className="text-sm font-medium text-zinc-400">Closelog</span>
          </div>
          <p className="text-xs text-zinc-600">
            &copy; {new Date().getFullYear()} Closelog. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}

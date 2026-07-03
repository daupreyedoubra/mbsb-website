import RevealHeading from "@/components/ui/RevealHeading";
import { SPONSOR_PANEL, SPONSOR_PARTNERS } from "@/lib/event-data";

export default function Sponsorship() {
  return (
    <section id="sponsorship" className="relative overflow-hidden bg-royal-deep py-24 sm:py-32">
      <div
        className="blob pointer-events-none absolute -right-28 top-1/4 z-decor h-[360px] w-[360px] bg-azure/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-content relative z-content">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
          In partnership with
        </p>

        <div
          className="group mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        >
          <div className="flex w-max animate-marquee gap-3 group-hover:[animation-play-state:paused]">
            {[...SPONSOR_PARTNERS, ...SPONSOR_PARTNERS].map((partner, i) => (
              <span
                key={`${partner}-${i}`}
                className="shrink-0 rounded-full bg-white/[0.07] px-5 py-2.5 text-sm font-semibold text-white/80 ring-1 ring-white/10"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-2xl rounded-[32px] bg-white/[0.06] p-10 text-center ring-1 ring-white/10 sm:p-14">
          <RevealHeading className="text-balance font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05] tracking-[-0.02em] text-white">
            {SPONSOR_PANEL.title}
          </RevealHeading>
          <p className="mx-auto mt-4 max-w-lg text-pretty leading-relaxed text-white/65">
            {SPONSOR_PANEL.body}
          </p>
          <a
            href={SPONSOR_PANEL.ctaHref}
            className="mt-8 inline-flex items-center justify-center rounded-full border border-white/25 px-8 py-3.5 text-sm font-semibold text-white transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-white/50 hover:bg-white/5"
          >
            {SPONSOR_PANEL.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}

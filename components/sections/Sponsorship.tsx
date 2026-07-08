import NoiseOverlay from "@/components/ui/NoiseOverlay";
import RevealHeading from "@/components/ui/RevealHeading";
import { SPONSOR_PANEL } from "@/lib/event-data";

export default function Sponsorship() {
  return (
    <section id="sponsorship" className="relative overflow-hidden bg-royal-deep py-24 sm:py-32">
      <NoiseOverlay />
      <div
        className="blob pointer-events-none absolute -right-28 top-1/4 z-decor h-[360px] w-[360px] bg-azure/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-content relative z-content">
        <div className="mx-auto max-w-2xl rounded-[32px] bg-white/[0.06] p-10 text-center ring-1 ring-white/10 sm:p-14">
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
          <p className="mt-5 text-xs font-medium text-white/40">{SPONSOR_PANEL.note}</p>
        </div>
      </div>
    </section>
  );
}

import RevealHeading from "@/components/ui/RevealHeading";
import { PILLARS } from "@/lib/event-data";

// PENDING CAST CONFIRMATION on the supporting lines.
export default function Topics() {
  return (
    <section id="topics" className="relative bg-mist/25 py-24 sm:py-32">
      <div className="container-content">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <RevealHeading className="max-w-lg text-balance font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
            The Four Pillars of MBSB 2.0
          </RevealHeading>
          <p className="max-w-sm text-pretty leading-relaxed text-ink/60">
            Four disciplines, one blueprint. Every pillar maps to working sessions led by a
            practitioner, not a theorist.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.name}
              className="flex flex-col gap-5 rounded-[28px] bg-white p-6 ring-1 ring-ink/[0.08] sm:p-8"
            >
              <span className="font-display text-sm font-semibold text-azure">{pillar.index}</span>
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                {pillar.name}
              </h3>
              <p className="text-pretty leading-relaxed text-ink/60">{pillar.line}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import RevealHeading from "@/components/ui/RevealHeading";
import { TOPICS } from "@/lib/event-data";

export default function Topics() {
  return (
    <section id="topics" className="relative bg-mist/25 py-24 sm:py-32">
      <div className="container-content">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <RevealHeading className="max-w-lg text-balance font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
            What we work through, in the room.
          </RevealHeading>
          <p className="max-w-sm text-pretty leading-relaxed text-ink/60">
            Ten disciplines, one blueprint. Every topic maps to a working session led by a
            practitioner, not a theorist.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          {TOPICS.map((topic) => (
            <span
              key={topic}
              className="rounded-full bg-white px-5 py-3 text-sm font-medium text-ink ring-1 ring-ink/[0.08]"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

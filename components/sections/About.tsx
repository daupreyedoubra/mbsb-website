import Image from "next/image";
import RevealHeading from "@/components/ui/RevealHeading";
import { ABOUT, EVENT } from "@/lib/event-data";

const INFO_ROW = [
  { label: "Date", value: EVENT.datesShort },
  { label: "Time", value: EVENT.time },
  { label: "Venue", value: EVENT.venue },
];

// PENDING CAST CONFIRMATION, drafted copy.
export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div
        className="blob pointer-events-none absolute -left-40 top-10 z-decor h-[320px] w-[320px] bg-mist/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-content relative z-content grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <RevealHeading className="max-w-xl text-balance font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
            {ABOUT.title}
          </RevealHeading>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink/70">
            {ABOUT.body}
          </p>

          <div className="mt-10">
            <p className="font-display text-lg font-semibold tracking-tight text-ink">
              {ABOUT.checklistTitle}
            </p>
            <ul className="mt-5 flex flex-col gap-4">
              {ABOUT.checklist.map((item) => (
                <li key={item} className="flex items-start gap-3.5">
                  <svg
                    className="mt-0.5 h-5 w-5 shrink-0 text-royal"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M4 10.5l3.5 3.5L16 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-pretty leading-relaxed text-ink/70">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {INFO_ROW.map((info) => (
              <div key={info.label} className="rounded-2xl bg-mist/25 px-4 py-3.5">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-royal/70">
                  {info.label}
                </p>
                <p className="mt-1 text-sm font-medium leading-snug text-ink">{info.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px]">
            <Image
              src="https://images.unsplash.com/photo-1574612357719-5dd0a272afe2?auto=format&fit=crop&w=1400&q=80"
              alt="Lagos business district skyline at dusk"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-royal-deep/50 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

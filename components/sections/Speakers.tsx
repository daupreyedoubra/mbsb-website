import RevealHeading from "@/components/ui/RevealHeading";
import SpeakersGrid, { type ResolvedSpeakerSlot } from "@/components/sections/SpeakersGrid";
import { publicFileExists } from "@/lib/assets";
import { SPEAKERS_2026, SPEAKERS_2026_COPY } from "@/lib/event-data";

export default function Speakers() {
  const resolvedSpeakers: ResolvedSpeakerSlot[] = SPEAKERS_2026.map((speaker, i) => {
    const index = String(i + 1).padStart(2, "0");
    if (!speaker.confirmed) {
      return { index, category: speaker.category, confirmed: false };
    }
    const relativePath = `images/speakers/${speaker.photo}`;
    const hasPhoto = publicFileExists(relativePath);
    return {
      index,
      category: speaker.category,
      confirmed: true,
      name: speaker.name,
      talk: speaker.talk,
      imageSrc: hasPhoto ? `/${relativePath}` : undefined,
      linkedinUrl: speaker.linkedinUrl,
    };
  });

  return (
    <section id="speakers" className="relative bg-white py-24 sm:py-32">
      <div className="container-content">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <RevealHeading className="max-w-lg text-balance font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
            {SPEAKERS_2026_COPY.title}
          </RevealHeading>
          <p className="max-w-sm text-pretty leading-relaxed text-ink/60">
            {SPEAKERS_2026_COPY.subtitle}
          </p>
        </div>

        <SpeakersGrid speakers={resolvedSpeakers} />
        <p className="mt-8 text-center text-sm text-ink/45">{SPEAKERS_2026_COPY.note}</p>
      </div>
    </section>
  );
}

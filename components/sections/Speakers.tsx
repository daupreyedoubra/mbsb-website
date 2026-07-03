import RevealHeading from "@/components/ui/RevealHeading";
import SpeakersGrid from "@/components/sections/SpeakersGrid";
import { publicFileExists } from "@/lib/assets";
import { SPEAKERS } from "@/lib/event-data";

export default function Speakers() {
  const resolvedSpeakers = SPEAKERS.map((speaker) => {
    const relativePath = `images/speakers/${speaker.photo}`;
    const hasPhoto = publicFileExists(relativePath);
    return {
      name: speaker.name,
      role: speaker.talk,
      company: speaker.bio,
      imageSrc: hasPhoto ? `/${relativePath}` : undefined,
    };
  });

  return (
    <section id="speakers" className="relative bg-white py-24 sm:py-32">
      <div className="container-content">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <RevealHeading className="max-w-lg text-balance font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
            Meet Your Faculty
          </RevealHeading>
          <p className="max-w-sm text-pretty leading-relaxed text-ink/60">10 Experts. One Mission.</p>
        </div>

        <SpeakersGrid speakers={resolvedSpeakers} />
      </div>
    </section>
  );
}

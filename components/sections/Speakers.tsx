import Image from "next/image";
import RevealHeading from "@/components/ui/RevealHeading";
import SpeakersGrid, { type ResolvedSpeakerSlot } from "@/components/sections/SpeakersGrid";
import { publicFileExists } from "@/lib/assets";
import { FACULTY_2025, SPEAKERS_2026, SPEAKERS_2026_COPY } from "@/lib/event-data";

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return `${first}${last}`.toUpperCase();
}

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

  const resolvedFaculty2025 = FACULTY_2025.members.map((member) => {
    const relativePath = `images/speakers/${member.photo}`;
    const hasPhoto = publicFileExists(relativePath);
    return { ...member, imageSrc: hasPhoto ? `/${relativePath}` : undefined };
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

        <div className="mt-20 border-t border-ink/10 pt-12">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-ink/40">
            {FACULTY_2025.title}
          </p>
          <p className="mt-2 max-w-xl text-pretty text-sm leading-relaxed text-ink/50">
            {FACULTY_2025.note}
          </p>

          <div className="mt-6 flex -space-x-3">
            {resolvedFaculty2025.map((member) => (
              <div
                key={member.name}
                title={member.name}
                className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-white"
              >
                {member.imageSrc ? (
                  <Image src={member.imageSrc} alt="" aria-hidden="true" fill sizes="56px" className="object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-mist/60 text-xs font-semibold text-royal">
                    {getInitials(member.name)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

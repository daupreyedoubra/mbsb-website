import Image from "next/image";
import NoiseOverlay from "@/components/ui/NoiseOverlay";
import { publicFileExists } from "@/lib/assets";
import { CONVENER } from "@/lib/event-data";

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return `${first}${last}`.toUpperCase();
}

export default function Convener() {
  const relativePath = `images/speakers/${CONVENER.photo}`;
  const hasPhoto = publicFileExists(relativePath);

  return (
    <section className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <NoiseOverlay />
      <div
        className="blob pointer-events-none absolute -left-24 -top-24 z-decor h-[340px] w-[340px] bg-royal/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-content relative z-content grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="flex flex-col items-start gap-6 lg:-mt-16">
          <div className="relative aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-[32px] bg-gradient-to-br from-royal to-royal-deep shadow-[0_48px_100px_-32px_rgba(0,0,0,0.6)]">
            {hasPhoto ? (
              <Image
                src={`/${relativePath}`}
                alt={`Portrait of ${CONVENER.name}`}
                fill
                sizes="(min-width: 1024px) 420px, 90vw"
                className="object-cover"
              />
            ) : (
              <div className="dot-cluster flex h-full w-full items-center justify-center text-white/10">
                <span className="font-display text-7xl font-black tracking-tight text-white/90">
                  {getInitials(CONVENER.name)}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="relative flex flex-col justify-center">
          <span
            className="pointer-events-none absolute -left-2 -top-10 font-display text-[8rem] font-black leading-none text-azure/25 sm:text-[10rem]"
            aria-hidden="true"
          >
            &rdquo;
          </span>
          <p className="relative font-display text-sm font-semibold uppercase tracking-[0.2em] text-sky">
            The {CONVENER.title}
          </p>
          <blockquote className="relative mt-5 text-balance font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.02em] text-white">
            {CONVENER.quote}
          </blockquote>

          <div className="relative mt-8">
            <p className="font-display text-xl font-bold text-white">{CONVENER.name}</p>
            <p className="text-sm text-white/50">
              {CONVENER.title}, Mainland Business Strategy Bootcamp
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

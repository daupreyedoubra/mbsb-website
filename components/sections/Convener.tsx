import Image from "next/image";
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
      <div
        className="blob pointer-events-none absolute -left-24 -top-24 z-decor h-[340px] w-[340px] bg-royal/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-content relative z-content grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="flex flex-col items-start gap-6">
          <div className="relative aspect-square w-full max-w-[280px] overflow-hidden rounded-[32px] bg-gradient-to-br from-royal to-royal-deep">
            {hasPhoto ? (
              <Image
                src={`/${relativePath}`}
                alt={`Portrait of ${CONVENER.name}`}
                fill
                sizes="280px"
                className="object-cover"
              />
            ) : (
              <div className="dot-cluster flex h-full w-full items-center justify-center text-white/10">
                <span className="font-display text-6xl font-bold tracking-tight text-white/90">
                  {getInitials(CONVENER.name)}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-sky">
            The {CONVENER.title}
          </p>
          <blockquote className="mt-5 text-balance font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.01em] text-white">
            &ldquo;{CONVENER.quote}&rdquo;
          </blockquote>

          <div className="mt-8">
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

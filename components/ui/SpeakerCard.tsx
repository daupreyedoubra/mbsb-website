import Image from "next/image";

type SpeakerCardProps = {
  name: string;
  role: string;
  company?: string;
  imageSrc?: string;
};

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return `${first}${last}`.toUpperCase();
}

export default function SpeakerCard({ name, role, company, imageSrc }: SpeakerCardProps) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-[28px] bg-white ring-1 ring-ink/[0.06] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2.5 hover:shadow-[0_48px_100px_-28px_rgba(13,31,110,0.5)]">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-br from-royal via-azure/60 to-royal-deep bg-[length:200%_200%] group-hover:animate-gradient-shift">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={`Portrait of ${name}`}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
        ) : (
          <div className="dot-cluster absolute inset-0 text-white/10" aria-hidden="true" />
        )}

        {!imageSrc && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="font-display text-5xl font-bold tracking-tight text-white/95"
              aria-hidden="true"
            >
              {getInitials(name)}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 px-5 py-5">
        <h3 className="font-display text-xl font-semibold leading-tight tracking-tight text-ink">
          {name}
        </h3>
        <p className="text-sm font-medium text-royal">{role}</p>
        {company && <p className="text-sm text-ink/60">{company}</p>}
      </div>
    </div>
  );
}

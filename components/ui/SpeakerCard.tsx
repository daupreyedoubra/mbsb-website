import Image from "next/image";

type SpeakerCardProps = {
  name: string;
  role: string;
  company?: string;
  imageSrc?: string;
  linkedinUrl?: string;
};

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return `${first}${last}`.toUpperCase();
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.03-1.85-3.03-1.86 0-2.14 1.45-2.14 2.94v5.66H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

export default function SpeakerCard({ name, role, company, imageSrc, linkedinUrl }: SpeakerCardProps) {
  const CardTag = linkedinUrl ? "a" : "div";
  const linkProps = linkedinUrl
    ? { href: linkedinUrl, target: "_blank", rel: "noopener noreferrer", "aria-label": `${name} on LinkedIn` }
    : {};

  const displayRole = role || "Topic Coming Soon";

  return (
    <CardTag
      {...linkProps}
      className="group relative flex flex-col overflow-hidden rounded-[20px] bg-ink transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2.5 hover:shadow-[0_48px_100px_-28px_rgba(13,31,110,0.5)]"
    >
      <div className="relative aspect-square w-full overflow-hidden">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={`Portrait of ${name}`}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-royal via-azure/60 to-royal-deep">
            <span
              className="font-display text-5xl font-bold tracking-tight text-white/95"
              aria-hidden="true"
            >
              {getInitials(name)}
            </span>
          </div>
        )}

        {linkedinUrl && (
          <span
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-royal opacity-0 shadow-md transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100"
            aria-hidden="true"
          >
            <LinkedInIcon />
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 px-4 py-4">
        <h3 className="font-display text-lg font-semibold leading-tight tracking-tight text-white sm:text-xl">
          {name}
        </h3>
        <p className={`text-sm font-medium ${role ? "text-white/70" : "text-cyan-400"}`}>
          {displayRole}
        </p>
        {company && <p className="text-sm text-white/50">{company}</p>}
      </div>
    </CardTag>
  );
}

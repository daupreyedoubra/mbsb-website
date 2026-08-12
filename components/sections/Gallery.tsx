import { publicFileExists } from "@/lib/assets";
import { GALLERY } from "@/lib/event-data";
import Image from "next/image";

// Define image layout types: "tall" = full height, "small" = floating thumbnail
type ImageLayout = { type: "tall" | "small"; offset?: string };

const imageLayouts: ImageLayout[] = [
  { type: "tall" },
  { type: "small", offset: "-translate-y-4" },
  { type: "tall" },
  { type: "small", offset: "translate-y-8" },
  { type: "tall" },
  { type: "small", offset: "-translate-y-6" },
  { type: "tall" },
  { type: "small", offset: "translate-y-4" },
  { type: "tall" },
  { type: "small", offset: "-translate-y-8" },
  { type: "tall" },
  { type: "small", offset: "translate-y-6" },
];

function GalleryImage({
  src,
  alt,
  layout,
  index,
}: {
  src: string;
  alt: string;
  layout: ImageLayout;
  index: number;
}) {
  const isTall = layout.type === "tall";

  return (
    <div
      className={`relative flex-shrink-0 ${layout.offset || ""} ${
        isTall
          ? "h-[280px] w-[200px] sm:h-[380px] sm:w-[280px]"
          : "h-[160px] w-[120px] sm:h-[220px] sm:w-[160px]"
      } ${!isTall ? "-ml-8 sm:-ml-12 z-10" : ""}`}
    >
      <div
        className={`relative h-full w-full overflow-hidden rounded-3xl ${
          !isTall ? "shadow-xl shadow-black/25" : ""
        }`}
      >
        <Image
          src={src}
          alt={`${alt} ${index + 1}`}
          fill
          className="object-cover"
          sizes={isTall ? "(max-width: 640px) 200px, 280px" : "(max-width: 640px) 120px, 160px"}
        />
      </div>
    </div>
  );
}

function CameraIcon() {
  return (
    <svg
      className="h-6 w-6 text-azure/70"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13" r="3.5" />
    </svg>
  );
}

export default function Gallery() {
  const existingPhotos = GALLERY.filenames.filter((filename) =>
    publicFileExists(`${GALLERY.folder}/${filename}`)
  );

  // Duplicate images for seamless infinite loop
  const duplicatedPhotos = [...existingPhotos, ...existingPhotos];

  return (
    <section id="gallery" className="relative overflow-hidden bg-white py-24 sm:py-32">
      {/* Large faint "LAGOS" watermark */}
      <span
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[20vw] font-black uppercase leading-none text-ink/[0.05] sm:text-[18vw]"
        aria-hidden="true"
      >
        LAGOS
      </span>

      <div className="container-content relative z-10">
        {/* Header with title and subtitle side by side */}
        <div className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-baseline sm:gap-6">
          <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
            {GALLERY.title}
          </h2>
          <p className="text-lg text-ink/60">{GALLERY.subtitle}</p>
        </div>
      </div>

      {existingPhotos.length > 0 ? (
        <div className="group relative w-full overflow-hidden py-4">
          {/* Scrolling track */}
          <div className="animate-gallery-scroll flex w-max items-center gap-4 pl-4 sm:gap-6 sm:pl-8">
            {duplicatedPhotos.map((filename, i) => (
              <GalleryImage
                key={`${filename}-${i}`}
                src={`/${GALLERY.folder}/${filename}`}
                alt={`${GALLERY.title} highlight`}
                layout={imageLayouts[i % imageLayouts.length]}
                index={i % existingPhotos.length}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="container-content relative z-10">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: GALLERY.placeholderCount }).map((_, i) => (
              <div
                key={i}
                className="dot-cluster relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-2xl bg-royal-deep text-white/[0.06]"
              >
                <CameraIcon />
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-ink/45">{GALLERY.emptyNote}</p>
        </div>
      )}
    </section>
  );
}

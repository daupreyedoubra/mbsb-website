import { publicFileExists } from "@/lib/assets";
import { GALLERY } from "@/lib/event-data";
import Image from "next/image";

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
        <div className="group relative w-full overflow-hidden">
          {/* Scrolling film strip */}
          <div className="animate-gallery-scroll flex w-max gap-4">
            {duplicatedPhotos.map((filename, i) => (
              <div
                key={`${filename}-${i}`}
                className="relative h-[400px] w-auto flex-shrink-0 overflow-hidden rounded-3xl"
              >
                <Image
                  src={`/${GALLERY.folder}/${filename}`}
                  alt={`${GALLERY.title} highlight ${(i % existingPhotos.length) + 1}`}
                  width={600}
                  height={400}
                  className="h-full w-auto object-cover"
                  sizes="(max-width: 640px) 300px, 600px"
                />
              </div>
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

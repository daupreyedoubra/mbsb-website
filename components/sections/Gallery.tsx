import GalleryCarousel from "@/components/sections/GalleryCarousel";
import RevealHeading from "@/components/ui/RevealHeading";
import { publicFileExists } from "@/lib/assets";
import { GALLERY } from "@/lib/event-data";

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

  return (
    <section id="gallery" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <span
        className="pointer-events-none absolute -right-6 top-12 select-none font-display text-[9rem] font-black leading-none text-transparent sm:-right-10 sm:text-[16rem]"
        style={{ WebkitTextStroke: "1px rgba(0,168,255,0.12)" }}
        aria-hidden="true"
      >
        LAGOS
      </span>

      <div className="container-content relative z-content">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <RevealHeading className="max-w-lg text-balance font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
            {GALLERY.title}
          </RevealHeading>
          <p className="max-w-sm text-pretty leading-relaxed text-ink/60">{GALLERY.subtitle}</p>
        </div>

        {existingPhotos.length > 0 ? (
          <div className="mt-14 w-full max-w-full overflow-hidden">
            <GalleryCarousel
              images={existingPhotos.map((filename) => `/${GALLERY.folder}/${filename}`)}
              alt={`${GALLERY.title} highlight`}
            />
          </div>
        ) : (
          <>
            <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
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
          </>
        )}
      </div>
    </section>
  );
}

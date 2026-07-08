import Image from "next/image";

export default function GalleryGrid({ images, alt }: { images: string[]; alt: string }) {
  return (
    <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {images.map((src) => (
        <div key={src} className="relative aspect-[4/5] overflow-hidden rounded-2xl">
          <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" className="object-cover" />
        </div>
      ))}
    </div>
  );
}

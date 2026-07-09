"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useAnimationFrame } from "framer-motion";
import CarouselCard from "@/components/ui/CarouselCard";
import GalleryGrid from "@/components/ui/GalleryGrid";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

const AUTO_REVOLUTION_MS = 40000;
const HOVER_REVOLUTION_MS = 120000;
const DRAG_SENSITIVITY = 0.4;
const MOMENTUM_DECAY_PER_FRAME = 0.94;
const MOMENTUM_STOP_THRESHOLD = 0.001;

export default function GalleryCarousel({ images, alt }: { images: string[]; alt: string }) {
  const reduceMotion = useSafeReducedMotion();
  const count = images.length;

  const rotation = useMotionValue(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [geometry, setGeometry] = useState({ width: 280, height: 210, radius: 620 });

  const velocity = useRef(0);
  const dragging = useRef(false);
  const lastPointerX = useRef(0);
  const lastTimestamp = useRef<number | null>(null);

  useEffect(() => {
    const updateGeometry = () => {
      const desktop = window.innerWidth >= 640;
      const width = desktop ? 280 : 200;
      const height = width * 0.75;
      const radius = (width / (2 * Math.tan(Math.PI / count))) * 1.5;
      setGeometry({ width, height, radius });
    };
    updateGeometry();
    window.addEventListener("resize", updateGeometry);
    return () => window.removeEventListener("resize", updateGeometry);
  }, [count]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.1,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (reduceMotion || !inView || dragging.current) return;

    if (Math.abs(velocity.current) > MOMENTUM_STOP_THRESHOLD) {
      rotation.set(rotation.get() + velocity.current * delta);
      velocity.current *= Math.pow(MOMENTUM_DECAY_PER_FRAME, delta / 16.67);
      if (Math.abs(velocity.current) < MOMENTUM_STOP_THRESHOLD) velocity.current = 0;
      return;
    }

    const revolutionMs = hovering ? HOVER_REVOLUTION_MS : AUTO_REVOLUTION_MS;
    rotation.set(rotation.get() + (360 / revolutionMs) * delta);
  });

  if (reduceMotion) {
    return <GalleryGrid images={images} alt={alt} />;
  }

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    velocity.current = 0;
    lastPointerX.current = e.clientX;
    lastTimestamp.current = performance.now();
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current || lastTimestamp.current === null) return;
    const now = performance.now();
    const dx = e.clientX - lastPointerX.current;
    const dt = Math.max(1, now - lastTimestamp.current);
    const deltaDeg = dx * DRAG_SENSITIVITY;

    rotation.set(rotation.get() + deltaDeg);
    velocity.current = deltaDeg / dt;
    lastPointerX.current = e.clientX;
    lastTimestamp.current = now;
  };

  const endDrag = () => {
    dragging.current = false;
    lastTimestamp.current = null;
  };

  return (
    <div
      ref={containerRef}
      className="relative mx-auto h-[260px] w-full max-w-full overflow-hidden cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[380px] sm:max-w-5xl"
      style={{ perspective: 1200 }}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <motion.div
        className="absolute left-1/2 top-1/2"
        style={{ transformStyle: "preserve-3d", rotateY: rotation }}
      >
        {images.map((src, i) => (
          <CarouselCard
            key={src}
            src={src}
            alt={alt}
            rotation={rotation}
            baseAngle={(360 / count) * i}
            radius={geometry.radius}
            width={geometry.width}
            height={geometry.height}
          />
        ))}
      </motion.div>
    </div>
  );
}

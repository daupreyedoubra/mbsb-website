"use client";

import Image from "next/image";
import { motion, useTransform, type MotionValue } from "framer-motion";

type CarouselCardProps = {
  src: string;
  alt: string;
  rotation: MotionValue<number>;
  baseAngle: number;
  radius: number;
  width: number;
  height: number;
};

export default function CarouselCard({ src, alt, rotation, baseAngle, radius, width, height }: CarouselCardProps) {
  const opacity = useTransform(rotation, (r) => {
    const angle = (((r + baseAngle) % 360) + 360) % 360;
    const normalized = angle > 180 ? angle - 360 : angle;
    return Math.abs(normalized) > 90 ? 0.35 : 1;
  });

  return (
    <motion.div
      className="absolute left-0 top-0 overflow-hidden rounded-2xl shadow-[0_24px_60px_-20px_rgba(0,0,0,0.5)]"
      style={{
        width,
        height,
        marginLeft: -width / 2,
        marginTop: -height / 2,
        transform: `rotateY(${baseAngle}deg) translateZ(${radius}px)`,
        opacity,
      }}
    >
      <Image src={src} alt={alt} fill sizes={`${width}px`} className="pointer-events-none object-cover" draggable={false} />
    </motion.div>
  );
}

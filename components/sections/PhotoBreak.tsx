"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

export default function PhotoBreak({ imageSrc }: { imageSrc: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useSafeReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["-8%", "8%"]);

  return (
    <section ref={sectionRef} className="relative isolate h-[60vh] overflow-hidden bg-ink">
      <motion.div className="absolute inset-0" style={{ y: imageY }}>
        <Image
          src={imageSrc}
          alt="Delegates at MBSB 1.0 working through a live session"
          fill
          sizes="100vw"
          className="scale-110 object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />

      <div className="container-content relative z-content flex h-full items-center">
        <p className="max-w-2xl text-balance font-display text-[clamp(1.75rem,4vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-white">
          Two days that change how you run your business.
        </p>
      </div>
    </section>
  );
}

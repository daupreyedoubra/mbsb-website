"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import NoiseOverlay from "@/components/ui/NoiseOverlay";
import RevealHeading from "@/components/ui/RevealHeading";
import { CTA, TICKET_URL } from "@/lib/event-data";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useSafeReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const blobOneY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-40, 40]);
  const blobTwoY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [40, -40]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-gradient-to-br from-royal via-royal-deep to-ink py-24 sm:py-32"
    >
      <NoiseOverlay />
      <motion.div
        className="pointer-events-none absolute -left-24 -top-16 z-decor h-[380px] w-[380px]"
        style={{ y: blobOneY }}
      >
        <div className="blob h-full w-full animate-blob-float bg-azure/25 blur-3xl" aria-hidden="true" />
      </motion.div>
      <motion.div
        className="pointer-events-none absolute -right-20 bottom-0 z-decor h-[320px] w-[320px]"
        style={{ y: blobTwoY }}
      >
        <div
          className="blob-alt h-full w-full animate-blob-float-slow bg-sky/15 blur-3xl"
          aria-hidden="true"
        />
      </motion.div>

      <div className="container-content relative z-content flex flex-col items-center text-center">
        <Image
          src="/images/mbsb-logo.png"
          alt="Mainland Business Strategy Bootcamp"
          width={220}
          height={73}
          className="h-14 w-auto opacity-95 sm:h-16"
        />

        <RevealHeading className="mt-8 max-w-2xl text-balance font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.02em] text-white">
          {CTA.headline}
        </RevealHeading>

        <p className="mt-5 max-w-lg text-pretty text-lg leading-relaxed text-white/70">
          {CTA.subline}
        </p>

        <MagneticButton
          href={TICKET_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex items-center justify-center rounded-full bg-azure px-10 py-4 text-base font-semibold text-ink"
        >
          {CTA.ctaLabel}
        </MagneticButton>

        <p className="mt-4 text-xs font-medium text-white/40">Secure checkout via the official Selar page</p>
      </div>
    </section>
  );
}

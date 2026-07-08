"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import CountdownTimer from "@/components/ui/CountdownTimer";
import MagneticButton from "@/components/ui/MagneticButton";
import NoiseOverlay from "@/components/ui/NoiseOverlay";
import { HERO, TICKET_URL } from "@/lib/event-data";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.85 },
  show: { opacity: 1, scale: 1 },
};

const lineContainer = {
  hidden: {},
  show: { transition: { delayChildren: 0.45, staggerChildren: 0.08 } },
};

const lineVariant = {
  hidden: { y: "110%", opacity: 0 },
  show: { y: "0%", opacity: 1, transition: { duration: 0.7, ease: EASE } },
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useSafeReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const blobOneY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, 60]);
  const blobTwoY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -40]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative isolate overflow-hidden bg-ink pb-20 pt-36 sm:pb-28 sm:pt-44"
    >
      {/* Photographic backdrop */}
      <div className="absolute inset-0 z-base">
        <Image
          src="https://images.unsplash.com/photo-1618828665011-0abd973f7bb8?auto=format&fit=crop&w=2400&q=80"
          alt="Aerial view of Lagos, Nigeria's business district along the lagoon"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-royal-deep/85 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-royal-deep/60 via-transparent to-royal-deep/40" />
      </div>
      <NoiseOverlay />

      {/* Decorative blobs, echoing the brand mark */}
      <motion.div
        className="pointer-events-none absolute -right-24 -top-24 z-decor h-[420px] w-[420px]"
        style={{ y: blobOneY }}
      >
        <div className="blob h-full w-full animate-blob-float bg-azure/20 blur-3xl" aria-hidden="true" />
      </motion.div>
      <motion.div
        className="pointer-events-none absolute -left-32 top-1/3 z-decor h-[360px] w-[360px]"
        style={{ y: blobTwoY }}
      >
        <div
          className="blob-alt h-full w-full animate-blob-float-slow bg-sky/10 blur-3xl"
          aria-hidden="true"
        />
      </motion.div>

      <div className="container-content relative z-content">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ duration: 0.6, ease: EASE, delay: 0.35 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <span className="rounded-full border border-azure bg-azure/90 px-5 py-2 text-sm font-bold text-white backdrop-blur-sm">
              {HERO.pillDate}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-azure/60 bg-white/10 px-5 py-2 text-sm font-bold text-white backdrop-blur-sm">
              <svg width="12" height="12" viewBox="0 0 12 12" className="shrink-0 text-azure" aria-hidden="true">
                <rect x="2" y="2" width="8" height="8" fill="currentColor" transform="rotate(45 6 6)" />
              </svg>
              {HERO.pillVenue}
            </span>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="show"
            variants={lineContainer}
            className="mt-6 font-display text-[clamp(3rem,8vw,6.5rem)] font-black leading-[0.92] tracking-[-0.03em] text-white"
          >
            <span className="block overflow-hidden">
              <motion.span variants={lineVariant} className="block">
                {HERO.headlineLine1}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span variants={lineVariant} className="block">
                {HERO.headlineLine2}
                <span className="text-azure">.</span>
              </motion.span>
            </span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ duration: 0.6, ease: EASE, delay: 0.65 }}
            className="mt-6 font-body text-lg font-medium tracking-[0.08em] text-mist"
          >
            {HERO.subline}
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            variants={scaleUp}
            transition={{ duration: 0.5, ease: EASE, delay: 0.78 }}
            className="mt-9"
          >
            <MagneticButton
              href={TICKET_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={
                reduceMotion
                  ? undefined
                  : {
                      scale: 1.03,
                      boxShadow: "0 0 56px 12px rgba(0,168,255,0.6)",
                      transition: { duration: 0.25, ease: EASE },
                    }
              }
              className="inline-flex items-center justify-center rounded-full bg-azure px-12 py-5 text-base font-bold text-ink"
            >
              {HERO.ctaLabel}
            </MagneticButton>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ duration: 0.6, ease: EASE, delay: 0.92 }}
            className="mt-12"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-white/50">
              Doors open in
            </p>
            <CountdownTimer />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

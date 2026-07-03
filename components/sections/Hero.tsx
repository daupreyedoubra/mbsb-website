"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import CountdownTimer from "@/components/ui/CountdownTimer";
import MagneticButton from "@/components/ui/MagneticButton";
import { EVENT, HERO } from "@/lib/event-data";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const lineContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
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

  const headlineWords = HERO.headline.split(" ");
  const mid = Math.ceil(headlineWords.length / 2);
  const headlineLines = [headlineWords.slice(0, mid).join(" "), headlineWords.slice(mid).join(" ")];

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
        <div className="max-w-3xl">
          <motion.p
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ duration: 0.6, ease: EASE, delay: 0.45 }}
            className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-sky"
          >
            {EVENT.edition} &middot; {HERO.eyebrow}
          </motion.p>

          <motion.h1
            initial="hidden"
            animate="show"
            variants={lineContainer}
            className="mt-5 font-display text-[clamp(2.5rem,6.5vw,5.5rem)] font-bold uppercase leading-[0.98] tracking-[-0.02em] text-white"
          >
            {headlineLines.map((line) => (
              <span key={line} className="block overflow-hidden">
                <motion.span variants={lineVariant} className="block">
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ duration: 0.6, ease: EASE, delay: 0.55 }}
            className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/75 sm:text-xl"
          >
            {HERO.subline}
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ duration: 0.6, ease: EASE, delay: 0.65 }}
            className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm">
              <svg
                className="h-5 w-5 shrink-0 text-sky"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 10h18" strokeLinecap="round" />
              </svg>
              <span className="text-sm font-medium text-white">{EVENT.datesShort}</span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm">
              <svg
                className="h-5 w-5 shrink-0 text-sky"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M12 21s-7-6.1-7-11a7 7 0 1 1 14 0c0 4.9-7 11-7 11Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <span className="text-sm font-medium text-white">{EVENT.venue}</span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm">
              <svg
                className="h-5 w-5 shrink-0 text-sky"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3.5 2" strokeLinecap="round" />
              </svg>
              <span className="text-sm font-medium text-white">{EVENT.time}</span>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ duration: 0.6, ease: EASE, delay: 0.75 }}
            className="mt-9"
          >
            <MagneticButton
              href={EVENT.ticketUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-azure px-8 py-4 text-base font-semibold text-ink"
            >
              {HERO.ctaLabel}
            </MagneticButton>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ duration: 0.6, ease: EASE, delay: 0.85 }}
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

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, useInView, useReducedMotion } from "framer-motion";
import NoiseOverlay from "@/components/ui/NoiseOverlay";
import { STATS } from "@/lib/event-data";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function CountUpValue({ value }: { value: string }) {
  const match = value.match(/\d+/);
  const num = match ? parseInt(match[0], 10) : null;
  const prefix = match ? value.slice(0, match.index) : "";
  const suffix = match ? value.slice(match.index! + match[0].length) : "";

  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || num === null) return;
    if (reduceMotion) {
      setDisplay(num);
      return;
    }
    const controls = animate(0, num, {
      duration: 1.4,
      ease: EASE,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, num, reduceMotion]);

  if (num === null) {
    return <span ref={ref}>{value}</span>;
  }

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export default function StatsBand() {
  return (
    <section className="relative overflow-hidden bg-ink py-16 sm:py-20">
      <div className="absolute inset-0 z-base">
        <Image
          src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=2400&q=80"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-royal-deep/90" />
      </div>
      <NoiseOverlay />
      <div
        className="dot-cluster pointer-events-none absolute inset-0 z-decor text-white/[0.04]"
        aria-hidden="true"
      />

      <div className="container-content relative z-content grid grid-cols-2 justify-center justify-items-center gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center gap-2 text-center border-l-0 first:pl-0 lg:border-l lg:border-white/10 lg:pl-8 lg:first:border-l-0"
          >
            <span className="font-display text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
              <CountUpValue value={stat.value} />
            </span>
            <span className="max-w-[20ch] text-sm leading-snug text-white/60">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

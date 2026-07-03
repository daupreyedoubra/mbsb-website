"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EVENT } from "@/lib/event-data";

const TARGET_DATE = new Date(EVENT.countdownTarget);

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(): TimeLeft {
  const diff = Math.max(0, TARGET_DATE.getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function Digit({ display, reduceMotion }: { display: string; reduceMotion: boolean }) {
  if (reduceMotion) {
    return <span className="tabular-nums">{display}</span>;
  }

  return (
    <span
      className="relative inline-grid h-[1.2em] place-items-center overflow-hidden tabular-nums leading-none"
      style={{ minWidth: `${display.length}ch` }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={display}
          initial={{ y: "60%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-60%", opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 grid place-items-center whitespace-nowrap"
        >
          {display}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const interval = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(interval);
  }, []);

  const units: { label: string; display: string }[] = [
    { label: "Days", display: String(timeLeft?.days ?? 0) },
    { label: "Hours", display: (timeLeft?.hours ?? 0).toString().padStart(2, "0") },
    { label: "Mins", display: (timeLeft?.minutes ?? 0).toString().padStart(2, "0") },
    { label: "Secs", display: (timeLeft?.seconds ?? 0).toString().padStart(2, "0") },
  ];

  return (
    <div
      className="flex items-stretch gap-3 sm:gap-4"
      role="timer"
      aria-label="Countdown to MBSB 2.0"
    >
      {units.map((unit, i) => (
        <div key={unit.label} className="flex items-center gap-3 sm:gap-4">
          <div className="flex flex-col items-center gap-1 rounded-2xl bg-white/10 px-3.5 py-2.5 backdrop-blur-sm sm:px-5 sm:py-3.5">
            <span className="font-display text-3xl font-bold leading-none text-white sm:text-4xl">
              {timeLeft ? (
                <Digit display={unit.display} reduceMotion={!!reduceMotion} />
              ) : (
                "00"
              )}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60 sm:text-xs">
              {unit.label}
            </span>
          </div>
          {i < units.length - 1 && (
            <span className="font-display text-2xl font-bold text-white/25" aria-hidden="true">
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import RevealHeading from "@/components/ui/RevealHeading";
import { AGENDA, AGENDA_NOTE } from "@/lib/event-data";

const EASE = [0.16, 1, 0.3, 1] as const;

const listVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.04 },
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export default function Agenda() {
  const [activeDay, setActiveDay] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section id="agenda" className="relative overflow-hidden bg-royal-deep py-24 sm:py-32">
      <div
        className="blob-alt pointer-events-none absolute -right-32 bottom-0 z-decor h-[380px] w-[380px] bg-royal/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-content relative z-content">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <RevealHeading className="max-w-lg text-balance font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.02em] text-white">
            The Two-Day Blueprint
          </RevealHeading>

          <div className="flex gap-2 rounded-full bg-white/10 p-1.5">
            {AGENDA.map((day, i) => (
              <button
                key={day.label}
                type="button"
                onClick={() => setActiveDay(i)}
                className="relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                {activeDay === i && (
                  <motion.span
                    layoutId="agenda-tab-pill"
                    className="absolute inset-0 rounded-full bg-azure"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 220, damping: 26 }
                    }
                  />
                )}
                <span className={`relative z-10 ${activeDay === i ? "text-ink" : "text-white/70"}`}>
                  {day.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <p className="mt-2 text-sm font-medium text-white/60">{AGENDA_NOTE}</p>

        <div className="mt-10 min-h-[480px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDay}
              variants={listVariants}
              initial="hidden"
              animate="show"
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -12, transition: { duration: 0.3, ease: EASE } }}
              className="divide-y divide-white/10 border-t border-white/10"
            >
              {AGENDA[activeDay].sessions.map((session) => (
                <motion.div
                  key={`${activeDay}-${session.time}`}
                  variants={rowVariants}
                  className="grid grid-cols-[5.5rem_1fr] items-center gap-4 py-5 sm:grid-cols-[6.5rem_1fr] sm:gap-6"
                >
                  <span className="font-display text-lg font-semibold tabular-nums text-white/60">
                    {session.time}
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold tracking-tight text-white">
                      {session.title}
                    </p>
                    {session.speaker && (
                      <p className="mt-0.5 text-sm text-white/50">{session.speaker}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

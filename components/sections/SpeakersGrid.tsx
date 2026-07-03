"use client";

import { motion } from "framer-motion";
import SpeakerCard from "@/components/ui/SpeakerCard";

const EASE = [0.16, 1, 0.3, 1] as const;
const COLUMNS = 5;

type ResolvedSpeaker = {
  name: string;
  role: string;
  company?: string;
  imageSrc?: string;
};

export default function SpeakersGrid({ speakers }: { speakers: ResolvedSpeaker[] }) {
  return (
    <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
      {speakers.map((speaker, i) => {
        const row = Math.floor(i / COLUMNS);
        const col = i % COLUMNS;
        const delay = (row + col) * 0.06;

        return (
          <motion.div
            key={speaker.name}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, ease: EASE, delay }}
          >
            <SpeakerCard
              name={speaker.name}
              role={speaker.role}
              company={speaker.company}
              imageSrc={speaker.imageSrc}
            />
          </motion.div>
        );
      })}
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import MysteryCard from "@/components/ui/MysteryCard";
import SpeakerCard from "@/components/ui/SpeakerCard";

const EASE = [0.16, 1, 0.3, 1] as const;
const COLUMNS = 4;

export type ResolvedSpeakerSlot =
  | { index: string; category: string; confirmed: false }
  | {
      index: string;
      category: string;
      confirmed: true;
      name: string;
      talk: string;
      imageSrc?: string;
      linkedinUrl?: string;
    };

export default function SpeakersGrid({ speakers }: { speakers: ResolvedSpeakerSlot[] }) {
  return (
    <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-4 lg:gap-6">
      {speakers.map((speaker, i) => {
        const row = Math.floor(i / COLUMNS);
        const col = i % COLUMNS;
        const delay = (row + col) * 0.06;

        return (
          <motion.div
            key={speaker.index}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, ease: EASE, delay }}
          >
            {speaker.confirmed ? (
              <SpeakerCard
                name={speaker.name}
                role={speaker.talk}
                imageSrc={speaker.imageSrc}
                linkedinUrl={speaker.linkedinUrl}
              />
            ) : (
              <MysteryCard index={speaker.index} category={speaker.category} />
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import type { ElementType, ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

type RevealHeadingProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

export default function RevealHeading({ as: Tag = "h2", className, children }: RevealHeadingProps) {
  return (
    <Tag className={`overflow-hidden ${className ?? ""}`}>
      <motion.span
        className="block"
        initial={{ y: "100%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {children}
      </motion.span>
    </Tag>
  );
}

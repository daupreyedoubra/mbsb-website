"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

type MagneticButtonProps = HTMLMotionProps<"a"> & {
  strength?: number;
};

export default function MagneticButton({
  children,
  className,
  strength = 14,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reduceMotion = useReducedMotion();

  const canMagnetize =
    !reduceMotion &&
    typeof window !== "undefined" &&
    window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!canMagnetize || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: (relX / (rect.width / 2)) * strength, y: (relY / (rect.height / 2)) * strength });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  return (
    <motion.a
      ref={ref}
      className={className}
      tabIndex={0}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.5 }}
      whileHover={
        reduceMotion
          ? undefined
          : { boxShadow: "0 0 32px 6px rgba(0,168,255,0.45)", transition: { duration: 0.25, ease: EASE } }
      }
      whileTap={reduceMotion ? undefined : { scale: 0.97, transition: { duration: 0.15, ease: EASE } }}
      {...props}
    >
      {children}
    </motion.a>
  );
}

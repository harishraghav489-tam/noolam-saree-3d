"use client";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export default function Intro() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!reduce && matchMedia("(min-width: 721px)").matches) setOpen(true);
  }, [reduce]);
  if (reduce || !open) return null;
  return (
    <div className="silk-opening" aria-hidden>
      {[-1, 1].map((side) => (
        <motion.div
          key={side}
          initial={{ x: 0 }}
          animate={{ x: `${side * 101}%` }}
          onAnimationComplete={() => setOpen(false)}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
        />
      ))}
    </div>
  );
}

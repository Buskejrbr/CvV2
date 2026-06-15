"use client";

import { motion, useReducedMotion } from "motion/react";
import { easeOut } from "@/lib/animations";

export function AnimatedText({ text }: { text: string }) {
  const reduceMotion = useReducedMotion();
  const words = text.split(" ");

  return (
    <span className="inline-flex flex-wrap gap-x-[0.22em]">
      {words.map((word, index) => (
        <span className="overflow-hidden pb-1" key={`${word}-${index}`}>
          <motion.span
            className="inline-block"
            initial={reduceMotion ? false : { y: "110%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: reduceMotion ? 0 : 0.75,
              delay: reduceMotion ? 0 : 0.18 + index * 0.055,
              ease: easeOut,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

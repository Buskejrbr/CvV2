"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

export function IntroLoader() {
  const reduceMotion = useReducedMotion();
  const t = useTranslations("Intro");
  const words = t.raw("words") as string[];
  const wordCount = words.length;
  const [visible, setVisible] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (
      reduceMotion ||
      window.location.hash ||
      sessionStorage.getItem("portfolio-intro-seen")
    ) {
      return;
    }

    document.documentElement.classList.add("intro-active");

    const showTimer = window.setTimeout(() => setVisible(true), 0);
    const wordTimer = window.setInterval(() => {
      setWordIndex((current) => Math.min(current + 1, wordCount - 1));
    }, 560);
    const exitTimer = window.setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("portfolio-intro-seen", "true");
      document.documentElement.classList.remove("intro-active");
    }, 2050);

    return () => {
      window.clearTimeout(showTimer);
      window.clearInterval(wordTimer);
      window.clearTimeout(exitTimer);
      document.documentElement.classList.remove("intro-active");
    };
  }, [reduceMotion, wordCount]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[#03050a]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(14px)" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.15),transparent_38%)]" />
          <div className="relative w-full max-w-sm px-8">
            <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.36em] text-blue-300/60">
              {t("label")}
            </p>
            <div className="h-16 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={words[wordIndex]}
                  initial={{ y: 42, opacity: 0, filter: "blur(8px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -42, opacity: 0, filter: "blur(8px)" }}
                  transition={{ duration: 0.38 }}
                  className="text-4xl font-semibold tracking-[-0.05em] text-white"
                >
                  {words[wordIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
            <div className="mt-5 h-px overflow-hidden bg-white/10">
              <motion.div
                className="h-full origin-left bg-gradient-to-r from-blue-500 to-cyan-300"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.8, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

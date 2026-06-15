"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const x = useSpring(useMotionValue(-40), { stiffness: 500, damping: 32 });
  const y = useSpring(useMotionValue(-40), { stiffness: 500, damping: 32 });
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    document.documentElement.classList.add("custom-cursor");

    const handleMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setInteractive(Boolean((event.target as Element).closest("a, button, [data-cursor]")));
    };

    window.addEventListener("pointermove", handleMove);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, [x, y]);

  return (
    <div className="custom-cursor-elements hidden [@media(pointer:fine)]:block">
      <motion.span
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[110] size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200 mix-blend-screen"
        style={{ x, y }}
      />
      <motion.span
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[109] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-300/60 mix-blend-screen"
        style={{ x, y }}
        animate={{
          width: interactive ? 48 : 28,
          height: interactive ? 48 : 28,
          backgroundColor: interactive ? "rgba(59,130,246,0.12)" : "rgba(59,130,246,0)",
        }}
        transition={{ duration: 0.18 }}
      />
    </div>
  );
}

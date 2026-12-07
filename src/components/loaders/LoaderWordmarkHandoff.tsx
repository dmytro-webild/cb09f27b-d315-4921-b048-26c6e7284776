"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type LoaderWordmarkHandoffProps = {
  brand?: string;
  onComplete?: () => void;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const LoaderWordmarkHandoff = ({ onComplete }: LoaderWordmarkHandoffProps) => {
  const reduce = useReducedMotion();
  const [step, setStep] = useState<"drawing" | "bars" | "text" | "shimmer" | "exit" | "done">("drawing");

  const skip = useCallback(() => {
    window.dispatchEvent(new Event("kit:intro"));
    setStep("done");
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    if (reduce) {
      skip();
      return;
    }

    const t1 = setTimeout(() => setStep("bars"), 600);
    const t2 = setTimeout(() => setStep("text"), 1100);
    const t3 = setTimeout(() => setStep("shimmer"), 1500);
    const t4 = setTimeout(() => {
      setStep("exit");
      window.dispatchEvent(new Event("kit:intro"));
    }, 2000);
    const t5 = setTimeout(() => {
      setStep("done");
      onComplete?.();
    }, 2500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [reduce, onComplete, skip]);

  if (reduce || step === "done") return null;

  const isExiting = step === "exit";

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Skip intro animation"
      onClick={skip}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") skip();
      }}
      className="fixed inset-0 z-[60] cursor-pointer select-none bg-[#0a0a0a]"
    >
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isExiting ? 0 : 1, scale: isExiting ? 1.03 : 1 }}
        transition={{ duration: 0.5, ease: EXPO_OUT }}
        className="fixed inset-0 flex flex-col items-center justify-center p-6 bg-[#0a0a0a]"
      >
        {/* Emblem Container */}
        <div className="relative size-32 md:size-40 flex items-center justify-center">
          {/* Shimmer sweep layer */}
          {step === "shimmer" && (
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "200%" }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent pointer-events-none z-10"
            />
          )}

          <svg viewBox="0 0 100 100" className="size-full overflow-visible" fill="none">
            {/* Hexagon outline draws itself */}
            <motion.path
              d="M 28 24 L 8 52 L 28 94 L 72 94 L 92 52 L 72 24"
              stroke="#d4af37"
              strokeWidth="4.5"
              strokeLinecap="square"
              strokeLinejoin="miter"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
            />

            {/* Left Bar - rises first */}
            <motion.polygon
              points="30,90 41,90 41,26 30,37"
              fill="#d4af37"
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{
                scaleY: step !== "drawing" ? 1 : 0,
                opacity: step !== "drawing" ? 1 : 0,
              }}
              style={{ transformOrigin: "bottom center" }}
              transition={{ duration: 0.5, ease: EXPO_OUT, delay: 0.1 }}
            />

            {/* Center Bar - rises last with chevron top */}
            <motion.polygon
              points="44.5,90 55.5,90 55.5,17.5 50,6 44.5,17.5"
              fill="#d4af37"
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{
                scaleY: step !== "drawing" ? 1 : 0,
                opacity: step !== "drawing" ? 1 : 0,
              }}
              style={{ transformOrigin: "bottom center" }}
              transition={{ duration: 0.5, ease: EXPO_OUT, delay: 0.28 }}
            />

            {/* Right Bar - rises first */}
            <motion.polygon
              points="59,90 70,90 70,37 59,26"
              fill="#d4af37"
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{
                scaleY: step !== "drawing" ? 1 : 0,
                opacity: step !== "drawing" ? 1 : 0,
              }}
              style={{ transformOrigin: "bottom center" }}
              transition={{ duration: 0.5, ease: EXPO_OUT, delay: 0.1 }}
            />
          </svg>
        </div>

        {/* Wordmark & Subtext */}
        <div className="mt-6 flex flex-col items-center text-center overflow-hidden">
          <motion.h2
            initial={{ opacity: 0, y: 16, letterSpacing: "0.5em" }}
            animate={{
              opacity: step !== "drawing" && step !== "bars" ? 1 : 0,
              y: step !== "drawing" && step !== "bars" ? 0 : 16,
              letterSpacing: step !== "drawing" && step !== "bars" ? "0.22em" : "0.5em",
            }}
            transition={{ duration: 0.6, ease: EXPO_OUT }}
            className="font-heading text-2xl md:text-3xl font-medium uppercase text-[#f5efe0]"
          >
            VINANZA
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10, letterSpacing: "0.5em" }}
            animate={{
              opacity: step !== "drawing" && step !== "bars" ? 1 : 0,
              y: step !== "drawing" && step !== "bars" ? 0 : 10,
              letterSpacing: step !== "drawing" && step !== "bars" ? "0.38em" : "0.5em",
            }}
            transition={{ duration: 0.6, ease: EXPO_OUT, delay: 0.15 }}
            className="mt-2 font-serif text-xs md:text-sm font-normal uppercase text-[#d4af37]"
          >
            EVENT STAFFING
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
};

export default LoaderWordmarkHandoff;

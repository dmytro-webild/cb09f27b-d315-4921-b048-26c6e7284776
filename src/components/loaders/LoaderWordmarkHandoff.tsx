"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type LoaderWordmarkHandoffProps = {
  brand?: string;
  onComplete?: () => void;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const LoaderWordmarkHandoff = ({ brand = "VINANZA", onComplete }: LoaderWordmarkHandoffProps) => {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState<"drawing" | "text" | "line" | "split" | "done">("drawing");

  useEffect(() => {
    if (reduce) {
      window.dispatchEvent(new Event("kit:intro"));
      setStage("done");
      onComplete?.();
      return;
    }

    // Sequence timing
    const t1 = setTimeout(() => setStage("text"), 600);
    const t2 = setTimeout(() => setStage("line"), 1200);
    const t3 = setTimeout(() => {
      setStage("split");
      window.dispatchEvent(new Event("kit:intro"));
    }, 1900);
    const t4 = setTimeout(() => {
      setStage("done");
      onComplete?.();
    }, 2600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [reduce, onComplete]);

  if (reduce || stage === "done") return null;

  const isSplitting = stage === "split";

  return (
    <div aria-hidden="true" className="fixed inset-0 z-[60] pointer-events-none select-none">
      {/* Top half screen curtain */}
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: isSplitting ? "-100%" : "0%" }}
        transition={{ duration: 0.7, ease: EXPO_OUT }}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#0a0a0a] border-b border-[#d4af37]/20"
      />

      {/* Bottom half screen curtain */}
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: isSplitting ? "100%" : "0%" }}
        transition={{ duration: 0.7, ease: EXPO_OUT }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0a0a0a] border-t border-[#d4af37]/20"
      />

      {/* Content overlay container */}
      <motion.div
        animate={{ opacity: isSplitting ? 0 : 1 }}
        transition={{ duration: 0.3, ease: EXPO_OUT }}
        className="fixed inset-0 z-[61] flex flex-col items-center justify-center"
      >
        {/* Step 1: Gold diamond outline drawing itself */}
        <div className="relative size-16 md:size-20 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="size-full overflow-visible">
            <motion.polygon
              points="50,5 95,50 50,95 5,50"
              fill="none"
              stroke="#d4af37"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
          </svg>
        </div>

        {/* Step 2: "VINANZA" fades up in gold below */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: stage !== "drawing" ? 1 : 0, y: stage !== "drawing" ? 0 : 12 }}
          transition={{ duration: 0.6, ease: EXPO_OUT }}
          className="mt-6 font-heading text-2xl md:text-3xl tracking-[0.35em] text-[#d4af37] font-medium uppercase"
        >
          {brand}
        </motion.p>

        {/* Step 3: Thin gold horizontal line expands across center */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: stage === "line" || stage === "split" ? 1 : 0 }}
          transition={{ duration: 0.6, ease: EXPO_OUT }}
          className="absolute inset-x-0 top-1/2 h-[1px] bg-[#d4af37] -translate-y-1/2 origin-center"
        />
      </motion.div>
    </div>
  );
};

export default LoaderWordmarkHandoff;

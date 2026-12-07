"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type IntroOverlayProps = {
  onComplete?: () => void;
};

// 5 exact emblem polygons in 100 x 93.64 viewBox space
const POLYGONS = {
  leftOutline: "23.41,33.52 0,63.74 22.65,93.64 50,93.64 50,89.82 24.04,89.82 4.29,63.80 23.41,39.12",
  rightOutline: "76.59,33.52 100,63.74 77.35,93.64 50,93.64 50,89.82 75.96,89.82 95.71,63.80 76.59,39.12",
  leftBar: "39.44,13.37 39.44,93.64 26.46,93.64 26.46,29.84",
  rightBar: "60.31,13.44 73.54,30.13 73.54,93.64 60.31,93.64",
  centerBar: "50,0 57.25,9.33 57.25,93.64 42.75,93.64 42.75,9.33",
};

export default function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const reduce = useReducedMotion();
  const [isSkipped, setIsSkipped] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const triggerSiteIntro = useCallback(() => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("kit:intro"));
    }
  }, []);

  const skip = useCallback(() => {
    triggerSiteIntro();
    setIsSkipped(true);
    setTimeout(() => {
      setIsDone(true);
      onComplete?.();
    }, 300);
  }, [triggerSiteIntro, onComplete]);

  useEffect(() => {
    if (reduce) {
      triggerSiteIntro();
      const t = setTimeout(() => {
        setIsDone(true);
        onComplete?.();
      }, 500);
      return () => clearTimeout(t);
    }

    // Timeline steps:
    // At 1.9s: zoom through begins & trigger site intro
    const tZoom = setTimeout(() => {
      triggerSiteIntro();
    }, 1900);

    // At 2.7s: complete & unmount
    const tEnd = setTimeout(() => {
      setIsDone(true);
      onComplete?.();
    }, 2700);

    return () => {
      clearTimeout(tZoom);
      clearTimeout(tEnd);
    };
  }, [reduce, triggerSiteIntro, onComplete]);

  if (isDone) return null;

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Skip intro animation"
      onClick={skip}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") skip();
      }}
      className={`fixed inset-0 z-[9999] bg-background cursor-pointer select-none flex flex-col items-center justify-center overflow-hidden transition-opacity duration-300 ${
        isSkipped ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Reduced Motion fallback fade */}
      {reduce ? (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center"
        >
          <svg viewBox="0 0 100 93.64" className="w-36 md:w-44 text-accent" fill="currentColor">
            <polygon points={POLYGONS.leftOutline} />
            <polygon points={POLYGONS.rightOutline} />
            <polygon points={POLYGONS.leftBar} />
            <polygon points={POLYGONS.rightBar} />
            <polygon points={POLYGONS.centerBar} />
          </svg>
        </motion.div>
      ) : (
        /* Full Animated Sequence */
        <motion.div
          className="relative flex flex-col items-center justify-center w-full h-full"
          initial={{ opacity: 1 }}
          animate={{ opacity: [1, 1, 0] }}
          transition={{ times: [0, 0.703, 1], duration: 2.7, ease: "easeOut" }}
        >
          {/* Emblem Wrapper: handles zoom-through from 1.9s to 2.7s */}
          <motion.div
            className="relative flex items-center justify-center w-36 md:w-44 aspect-[100/93.64]"
            style={{ transformOrigin: "58.78% 46.82%" }} // Centered on gap between center and right bar
            initial={{ scale: 1, filter: "blur(0px)", opacity: 1 }}
            animate={{
              scale: [1, 1, 40],
              filter: ["blur(0px)", "blur(0px)", "blur(20px)"],
              opacity: [1, 1, 0],
            }}
            transition={{
              duration: 2.7,
              times: [0, 0.703, 1], // 1.9s / 2.7s = ~0.703
              ease: [0.7, 0, 0.84, 0],
            }}
          >
            <svg viewBox="0 0 100 93.64" className="w-full h-full overflow-visible" fill="none">
              <defs>
                {/* Glint Gradients */}
                <linearGradient id="glint-grad" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>

                {/* Clip Paths for Bars */}
                <clipPath id="clip-left-bar">
                  <polygon points={POLYGONS.leftBar} />
                </clipPath>
                <clipPath id="clip-right-bar">
                  <polygon points={POLYGONS.rightBar} />
                </clipPath>
                <clipPath id="clip-center-bar">
                  <polygon points={POLYGONS.centerBar} />
                </clipPath>
              </defs>

              {/* 0.0-0.4s: Outline Chevrons fade in and slide inward */}
              <motion.polygon
                points={POLYGONS.leftOutline}
                fill="var(--accent, #d4af37)"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: "easeOut", delay: 0 }}
              />
              <motion.polygon
                points={POLYGONS.rightOutline}
                fill="var(--accent, #d4af37)"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: "easeOut", delay: 0 }}
              />

              {/* 0.4-1.3s: Bars rise sequentially (Left -> Right -> Center) from translateY(60px) with clip-path reveals */}

              {/* LEFT BAR (0.4s - 0.9s) */}
              <g clipPath="url(#clip-left-bar)">
                <motion.polygon
                  points={POLYGONS.leftBar}
                  fill="var(--accent, #d4af37)"
                  initial={{ translateY: 60, opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
                  animate={{ translateY: 0, opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                  transition={{
                    duration: 0.5,
                    delay: 0.4,
                    ease: [0.34, 1.3, 0.64, 1], // slight overshoot settle
                  }}
                />
                {/* Light glint sweep running up the bar as it lands */}
                <motion.rect
                  x="0"
                  y="0"
                  width="100"
                  height="30"
                  fill="url(#glint-grad)"
                  initial={{ translateY: 100, opacity: 0 }}
                  animate={{ translateY: -30, opacity: [0, 1, 0] }}
                  transition={{ duration: 0.4, delay: 0.75, ease: "easeInOut" }}
                />
              </g>

              {/* RIGHT BAR (0.6s - 1.1s) */}
              <g clipPath="url(#clip-right-bar)">
                <motion.polygon
                  points={POLYGONS.rightBar}
                  fill="var(--accent, #d4af37)"
                  initial={{ translateY: 60, opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
                  animate={{ translateY: 0, opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                  transition={{
                    duration: 0.5,
                    delay: 0.6,
                    ease: [0.34, 1.3, 0.64, 1], // slight overshoot settle
                  }}
                />
                {/* Light glint sweep */}
                <motion.rect
                  x="0"
                  y="0"
                  width="100"
                  height="30"
                  fill="url(#glint-grad)"
                  initial={{ translateY: 100, opacity: 0 }}
                  animate={{ translateY: -30, opacity: [0, 1, 0] }}
                  transition={{ duration: 0.4, delay: 0.95, ease: "easeInOut" }}
                />
              </g>

              {/* CENTER BAR (0.8s - 1.3s) */}
              <g clipPath="url(#clip-center-bar)">
                <motion.polygon
                  points={POLYGONS.centerBar}
                  fill="var(--accent, #d4af37)"
                  initial={{ translateY: 60, opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
                  animate={{ translateY: 0, opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                  transition={{
                    duration: 0.5,
                    delay: 0.8,
                    ease: [0.34, 1.3, 0.64, 1], // slight overshoot settle
                  }}
                />
                {/* Light glint sweep */}
                <motion.rect
                  x="0"
                  y="0"
                  width="100"
                  height="30"
                  fill="url(#glint-grad)"
                  initial={{ translateY: 100, opacity: 0 }}
                  animate={{ translateY: -30, opacity: [0, 1, 0] }}
                  transition={{ duration: 0.4, delay: 1.15, ease: "easeInOut" }}
                />
              </g>
            </svg>
          </motion.div>

          {/* 1.3-1.8s: "VINANZA" and "EVENT STAFFING" fade up */}
          <motion.div
            className="absolute bottom-[20%] flex flex-col items-center text-center px-4 pointer-events-none"
            initial={{ opacity: 0, y: 15 }}
            animate={{
              opacity: [0, 0, 1, 1, 0],
              y: [15, 15, 0, 0, -10],
            }}
            transition={{
              duration: 2.7,
              times: [0, 0.481, 0.666, 0.703, 1], // 1.3s fade up to 1.8s, holds, then fades at 1.9s zoom
              ease: "easeOut",
            }}
          >
            <h1 className="font-heading text-3xl md:text-4xl font-normal tracking-[0.25em] text-accent uppercase">
              VINANZA
            </h1>
            <p className="mt-2 font-mono text-xs md:text-sm font-medium tracking-[0.4em] text-foreground uppercase">
              EVENT STAFFING
            </p>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

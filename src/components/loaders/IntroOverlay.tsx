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
  const [isExiting, setIsExiting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [count, setCount] = useState(0);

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

  // Smooth counter 00-100 over 0 - 1.9s
  useEffect(() => {
    if (reduce || isSkipped) return;
    const startTime = performance.now();
    const duration = 1900; // 1.9s
    let frameId: number;

    const updateCounter = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      setCount(Math.floor(progress * 100));
      if (progress < 1) {
        frameId = requestAnimationFrame(updateCounter);
      }
    };

    frameId = requestAnimationFrame(updateCounter);
    return () => cancelAnimationFrame(frameId);
  }, [reduce, isSkipped]);

  // Timeline & Exit sequence handling
  useEffect(() => {
    if (reduce) {
      triggerSiteIntro();
      const t = setTimeout(() => {
        setIsDone(true);
        onComplete?.();
      }, 500);
      return () => clearTimeout(t);
    }

    // At 2.1s: start exit sequence & reveal hero (trigger site intro)
    const tExit = setTimeout(() => {
      setIsExiting(true);
      triggerSiteIntro();
    }, 2100);

    // At 2.9s: complete exit & unmount overlay
    const tEnd = setTimeout(() => {
      setIsDone(true);
      onComplete?.();
    }, 2900);

    return () => {
      clearTimeout(tExit);
      clearTimeout(tEnd);
    };
  }, [reduce, triggerSiteIntro, onComplete]);

  if (isDone) return null;

  const vinanzaLetters = ["V", "I", "N", "A", "N", "Z", "A"];

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Skip intro animation"
      onClick={skip}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") skip();
      }}
      className="fixed inset-0 z-[9999] select-none cursor-pointer overflow-hidden pointer-events-auto"
    >
      {/* Black Background Overlay: lifts translateY 0 to -100% at 2.1s - 2.9s */}
      <motion.div
        className="absolute inset-0 bg-background"
        initial={{ y: "0%" }}
        animate={isExiting || isSkipped ? { y: "-100%" } : { y: "0%" }}
        transition={
          isSkipped
            ? { duration: 0.3, ease: "easeOut" }
            : { duration: 0.8, ease: [0.77, 0, 0.175, 1] }
        }
      />

      {/* Reduced Motion fallback fade */}
      {reduce ? (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 flex flex-col items-center justify-center w-full h-full"
        >
          <svg viewBox="0 0 100 93.64" className="w-[56px] h-auto text-accent" fill="currentColor">
            <polygon points={POLYGONS.leftOutline} />
            <polygon points={POLYGONS.rightOutline} />
            <polygon points={POLYGONS.leftBar} />
            <polygon points={POLYGONS.rightBar} />
            <polygon points={POLYGONS.centerBar} />
          </svg>
          <h1 className="mt-4 font-heading text-4xl text-accent tracking-[0.15em]">VINANZA</h1>
        </motion.div>
      ) : (
        /* Main Editorial Intro Content: Drifts up 20px and fades out on Exit (2.1s) */
        <motion.div
          className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6"
          initial={{ opacity: 1, y: 0 }}
          animate={isExiting || isSkipped ? { opacity: 0, y: -20 } : { opacity: 1, y: 0 }}
          transition={
            isSkipped
              ? { duration: 0.25 }
              : { duration: 0.6, ease: [0.33, 1, 0.68, 1] }
          }
        >
          {/* Centered Emblem (56px wide, gold accent) */}
          <div className="w-[56px] aspect-[100/93.64] relative flex items-center justify-center">
            <svg viewBox="0 0 100 93.64" className="w-full h-full overflow-visible text-accent" fill="none">
              <defs>
                <clipPath id="clip-intro-left-bar">
                  <polygon points={POLYGONS.leftBar} />
                </clipPath>
                <clipPath id="clip-intro-right-bar">
                  <polygon points={POLYGONS.rightBar} />
                </clipPath>
                <clipPath id="clip-intro-center-bar">
                  <polygon points={POLYGONS.centerBar} />
                </clipPath>
              </defs>

              {/* 0-0.8s: Chevrons fade in */}
              <motion.polygon
                points={POLYGONS.leftOutline}
                fill="currentColor"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0, ease: "easeOut" }}
              />
              <motion.polygon
                points={POLYGONS.rightOutline}
                fill="currentColor"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0, ease: "easeOut" }}
              />

              {/* 0-0.8s: Bars rise one by one with bottom clip-path reveal */}
              {/* Left Bar (0.0s - 0.5s) */}
              <g clipPath="url(#clip-intro-left-bar)">
                <motion.polygon
                  points={POLYGONS.leftBar}
                  fill="currentColor"
                  initial={{ translateY: 50, opacity: 0 }}
                  animate={{ translateY: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0, ease: [0.16, 1, 0.3, 1] }}
                />
              </g>

              {/* Right Bar (0.15s - 0.65s) */}
              <g clipPath="url(#clip-intro-right-bar)">
                <motion.polygon
                  points={POLYGONS.rightBar}
                  fill="currentColor"
                  initial={{ translateY: 50, opacity: 0 }}
                  animate={{ translateY: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                />
              </g>

              {/* Center Bar (0.3s - 0.8s) */}
              <g clipPath="url(#clip-intro-center-bar)">
                <motion.polygon
                  points={POLYGONS.centerBar}
                  fill="currentColor"
                  initial={{ translateY: 50, opacity: 0 }}
                  animate={{ translateY: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
              </g>
            </svg>
          </div>

          {/* VINANZA (large display serif, gold accent, letters rise from mask 0.5s-1.4s, staggered 0.06s) */}
          <div className="mt-6 flex items-center justify-center overflow-hidden">
            {vinanzaLetters.map((char, index) => (
              <div key={index} className="overflow-hidden inline-block py-1">
                <motion.span
                  className="inline-block font-heading text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-accent tracking-[0.14em] uppercase font-normal leading-none"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.45,
                    delay: 0.5 + index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {char}
                </motion.span>
              </div>
            ))}
          </div>

          {/* EVENT STAFFING (small ivory caps, wide letter-spacing fading in at 1.3s, tightening 0.6em -> 0.35em) */}
          <motion.p
            className="mt-3 sm:mt-4 font-mono text-xs sm:text-sm text-foreground/80 uppercase font-medium"
            initial={{ opacity: 0, letterSpacing: "0.6em" }}
            animate={{ opacity: 1, letterSpacing: "0.35em" }}
            transition={{ duration: 0.6, delay: 1.3, ease: "easeOut" }}
          >
            EVENT STAFFING
          </motion.p>

          {/* Outer Edges: NEW YORK CITY (left) and LONG ISLAND (right) sliding in 20px at 1.0s */}
          <motion.div
            className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 hidden sm:block font-heading text-xs md:text-sm tracking-[0.25em] text-foreground/70 uppercase"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 1.0, ease: "easeOut" }}
          >
            NEW YORK CITY
          </motion.div>

          <motion.div
            className="absolute right-6 md:left-auto md:right-12 top-1/2 -translate-y-1/2 hidden sm:block font-heading text-xs md:text-sm tracking-[0.25em] text-foreground/70 uppercase"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 1.0, ease: "easeOut" }}
          >
            LONG ISLAND
          </motion.div>

          {/* Bottom-Left: thin vertical gold line with a counter 00-100 (0-1.9s) */}
          <div className="absolute bottom-8 left-6 md:bottom-12 md:left-12 flex items-end gap-3 pointer-events-none">
            <div className="relative w-[1px] h-[80px] bg-white/10 overflow-hidden">
              <motion.div
                className="w-full bg-accent"
                initial={{ height: "0%" }}
                animate={{ height: "100%" }}
                transition={{ duration: 1.9, ease: "linear" }}
              />
            </div>
            <span className="font-mono text-xs md:text-sm text-accent tracking-wider">
              {String(count).padStart(2, "0")}
            </span>
          </div>

          {/* Bottom-Center: thin marquee fading in at 1.2s */}
          <motion.div
            className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 pointer-events-none font-mono text-[10px] sm:text-xs tracking-[0.2em] text-foreground/60 uppercase whitespace-nowrap"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2, ease: "easeOut" }}
          >
            WAITERS · BARTENDERS · CAPTAINS · KITCHEN STAFF ·
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

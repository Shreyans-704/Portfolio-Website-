"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MarqueeStrip from "./MarqueeStrip";

const SESSION_KEY = "shreyans_boot_seen";

const BOOT_LINES = [
  { prefix: "LOADING PROJECTS..........", status: "14 FOUND" },
  { prefix: "WAKING THE AI AGENTS......", status: "OK" },
  { prefix: "CONNECTING WEBSOCKETS.....", status: "OK" },
  { prefix: "BREWING COFFEE............", status: "OK" },
  { prefix: "SHIPPING TO PRODUCTION....", status: "OK" },
];

export default function BootScreen() {
  const [visible, setVisible] = useState(true);
  const [visibleLines, setVisibleLines] = useState(1);
  const [bootComplete, setBootComplete] = useState(false);
  const dismissedRef = useRef(false);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors in restricted environments
    }
    setVisible(false);
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
    requestAnimationFrame(() => {
      const mainEl = document.querySelector("main");
      if (mainEl instanceof HTMLElement) {
        mainEl.focus({ preventScroll: true });
      }
    });
  }, []);

  const skipToReady = useCallback(() => {
    setVisibleLines(BOOT_LINES.length);
    setBootComplete(true);
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") {
        dismissedRef.current = true;
        setVisible(false);
        return;
      }
    } catch {
      // Continue normally if sessionStorage is unavailable
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      skipToReady();
    }

    // Lock scroll only while overlay is visible
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const timers: number[] = [];

    if (!reducedMotion) {
      // Stagger lines over ~1.8s total
      BOOT_LINES.forEach((_, idx) => {
        if (idx === 0) return;
        timers.push(
          window.setTimeout(() => {
            setVisibleLines(idx + 1);
          }, idx * 360)
        );
      });

      timers.push(
        window.setTimeout(() => {
          setBootComplete(true);
        }, 1850)
      );
    }

    // Auto-dismiss after 3.5s so visitors never get stuck
    timers.push(
      window.setTimeout(() => {
        dismiss();
      }, 3500)
    );

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [dismiss, skipToReady]);

  useEffect(() => {
    if (!visible) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!bootComplete) {
        e.preventDefault();
        skipToReady();
        return;
      }
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        dismiss();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [visible, bootComplete, dismiss, skipToReady]);

  const handleContainerInteraction = () => {
    if (!bootComplete) {
      skipToReady();
    } else {
      dismiss();
    }
  };

  const progress = Math.round((visibleLines / BOOT_LINES.length) * 100);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
          onClick={handleContainerInteraction}
          className="fixed inset-0 z-[100] bg-[var(--background)] text-[var(--foreground)] flex flex-col justify-between select-none overflow-hidden"
        >
          {/* Top spacer for vertical centering */}
          <div className="h-8 shrink-0" />

          {/* Centered, left-aligned boot terminal block */}
          <div className="w-full max-w-xl mx-auto px-5 sm:px-8 py-6">
            <div className="relative mb-6 sm:mb-8">
              <div className="absolute -inset-6 bg-blue-500/15 blur-3xl rounded-full pointer-events-none" />
              <h2 className="relative text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-white leading-none">
                SHREYANS OS
              </h2>
              <p className="relative mt-2.5 text-[11px] sm:text-xs font-medium tracking-[0.2em] uppercase text-blue-400">
                V2027 · SOFTWARE ENGINEER &amp; AI DEVELOPER
              </p>
            </div>

            {/* Boot lines */}
            <div className="font-mono text-[11px] xs:text-xs sm:text-sm space-y-2 mb-6">
              {BOOT_LINES.slice(0, visibleLines).map((line, idx) => {
                const isLastVisible = idx === visibleLines - 1;
                return (
                  <div key={line.prefix} className="flex items-center whitespace-nowrap">
                    <span className="text-gray-300">{line.prefix}</span>
                    <span className="text-blue-400 font-semibold">{line.status}</span>
                    {isLastVisible && (
                      <span className="inline-block w-2 h-3.5 sm:h-4 bg-blue-400 ml-1.5 animate-pulse" />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Progress bar */}
            <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden mb-7">
              <div
                className="h-full bg-blue-500 transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Enter Portfolio button (reserves height so no internal jump) */}
            <div className="min-h-[48px] flex flex-wrap items-center gap-3 sm:gap-4">
              <motion.div
                initial={false}
                animate={{
                  opacity: bootComplete ? 1 : 0,
                  y: bootComplete ? 0 : 6,
                }}
                transition={{ duration: 0.25 }}
                className={`flex flex-wrap items-center gap-3 sm:gap-4 ${
                  bootComplete ? "pointer-events-auto" : "pointer-events-none"
                }`}
              >
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.stopPropagation();
                    dismiss();
                  }}
                  className="px-7 py-3 rounded-full bg-white text-black font-semibold text-xs sm:text-sm tracking-wide hover:bg-gray-200 transition-colors cursor-pointer"
                >
                  ENTER PORTFOLIO
                </button>
                <span className="text-xs text-gray-500 font-mono">or press Enter</span>
              </motion.div>
            </div>
          </div>

          {/* Bottom Marquee */}
          <div className="w-full shrink-0">
            <MarqueeStrip
              words={["SHIP IT", "BUILD IN PUBLIC", "PRODUCTION GRADE"]}
              speed={20}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

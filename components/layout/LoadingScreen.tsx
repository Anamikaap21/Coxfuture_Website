"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { prefersReducedMotion } from "@/lib/utils";

const LETTERS = ["C", "O", "X", "F", "U", "T", "U", "R", "E"];
const SESSION_KEY = "coxfuture_loaded_session";

export function LoadingScreen() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (prefersReducedMotion()) return;

    const alreadyVisited = window.sessionStorage.getItem(SESSION_KEY);
    if (alreadyVisited) return;

    setVisible(true);
    window.sessionStorage.setItem(SESSION_KEY, "1");

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1800);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="coxfuture-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          aria-hidden="true"
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#0A0A0F]"
        >
          <div className="relative flex flex-col items-center">
            <div className="flex items-center gap-1.5 sm:gap-2.5 overflow-hidden">
              {LETTERS.map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  initial={{ y: 36, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.05 * index,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={
                    index >= 3
                      ? "font-heading text-3xl font-bold tracking-[0.18em] text-brand-gradient sm:text-5xl"
                      : "font-heading text-3xl font-bold tracking-[0.18em] text-[#F5F5F7] sm:text-5xl"
                  }
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Gradient underline sweep */}
            <div className="mt-4 h-[3px] w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.25, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
                className="h-full w-full bg-brand-gradient"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.4 }}
              className="mt-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#9CA3AF]"
            >
              Engineering Digital Futures
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

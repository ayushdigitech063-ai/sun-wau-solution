"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useInView, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1];

export function HeroMotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function HeroMotionFadeUp({ children, delay = 0, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroMotionLine({ children, delay = 0, className }) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        initial={{ opacity: 0, y: "100%" }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay, ease }}
        className={`block ${className || ""}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function HeroMotionHighlight({ children, delay = 0.45, className }) {
  return (
    <motion.span
      initial={{ opacity: 0.85, scale: 0.98 }}
      animate={{ opacity: 1, scale: [0.98, 1.03, 1] }}
      transition={{ duration: 0.45, delay, ease }}
      className={`inline-block ${className || "text-primary"}`}
    >
      {children}
    </motion.span>
  );
}

export function HeroMotionImage({ children, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.2, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroMotionFloat({ children, delay = 0, className, ariaHidden }) {
  return (
    <motion.div
      aria-hidden={ariaHidden}
      animate={{ y: [0, -8, 0] }}
      transition={{
        duration: 6,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Counts up numeric stats (20+, 15+, 1K+) when scrolled into view.
 * Renders the final value by default for SSR and no-JS safety.
 * Keeps "24/7" static.
 * @param {{ value: string }} props
 */
export function StatCounter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || prefersReduced || hasAnimated.current) return;
    if (value === "24/7") return;

    const match = value.match(/^(\d+)(K?\+?)$/i);
    if (!match) return;

    hasAnimated.current = true;
    const target = parseInt(match[1], 10);
    const suffix = match[2] || "";
    const duration = 700;
    const start = performance.now();

    let rafId;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.max(1, Math.round(eased * target));
      setDisplay(`${current}${suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, prefersReduced, value]);

  return <span ref={ref}>{display}</span>;
}

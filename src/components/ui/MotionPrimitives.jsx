"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useInView, useReducedMotion } from "motion/react";
import { motionConfig } from "@/config/motion";

export function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const directionOffset = {
  up: { x: 0, y: 20 },
  down: { x: 0, y: -20 },
  left: { x: -24, y: 0 },
  right: { x: 24, y: 0 },
  none: { x: 0, y: 0 },
};

/**
 * Scroll-triggered reveal using only transform and opacity.
 * @param {{ children: React.ReactNode, direction?: "up"|"down"|"left"|"right"|"none", delay?: number, duration?: number, className?: string }} props
 */
export function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = motionConfig.duration.normal,
  className,
}) {
  const offset = directionOffset[direction] || directionOffset.up;

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={motionConfig.viewport}
      transition={{ duration, delay, ease: motionConfig.ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Container that staggers child StaggerItem animations on scroll.
 * @param {{ children: React.ReactNode, className?: string }} props
 */
export function StaggerGroup({ children, className }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={motionConfig.viewport}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: motionConfig.stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Individual staggered item.
 * @param {{ children: React.ReactNode, className?: string }} props
 */
export function StaggerItem({ children, className }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: motionConfig.duration.fast,
            ease: motionConfig.ease,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Counts up numeric stats when scrolled into view once.
 * Renders the final value by default for SSR and no-JS safety.
 * @param {{ value: string }} props
 */
export function CountUp({ value }) {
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
    const duration = 650;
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

"use client";

import { ReactNode, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  Variants,
} from "framer-motion";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Kinetic masked typography: splits text by words or lines and reveals each
 * cleanly upward from behind an overflow mask. Zero bounce, pure editorial control.
 */
export function KineticHeadline({
  lines,
  className = "",
  as = "h1",
  delay = 0,
  stagger = 0.08,
  immediate = false,
}: {
  lines: string[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}) {
  const Tag = as;

  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className="block"
            initial={{ y: "108%", opacity: 0.01 }}
            {...(immediate
              ? { animate: { y: "0%", opacity: 1 } }
              : {
                  whileInView: { y: "0%", opacity: 1 },
                  viewport: { once: true, amount: 0.25 },
                })}
            transition={{
              duration: 0.78,
              delay: delay + i * stagger,
              ease: EDITORIAL_EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * Kinetic character-level sweep for monumental brand display wordmarks (e.g. VOYAGER).
 */
export function KineticBrandDisplay({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <span className={`inline-flex overflow-hidden select-none ${className}`} aria-label={text}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{
            duration: 0.85,
            delay: 0.08 + i * 0.045,
            ease: EDITORIAL_EASE,
          }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

const staggerContainerVariants: Variants = {
  hidden: {},
  visible: (staggerDelay: number = 0.1) => ({
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.05,
    },
  }),
};

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.68,
      ease: EDITORIAL_EASE,
    },
  },
};

export function StaggerContainer({
  children,
  className = "",
  stagger = 0.1,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  immediate?: boolean;
}) {
  return (
    <motion.div
      className={className}
      variants={staggerContainerVariants}
      custom={stagger}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : {
            whileInView: "visible",
            viewport: { once: true, amount: 0.12 },
          })}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={staggerItemVariants}>
      {children}
    </motion.div>
  );
}

/**
 * Smooth scroll-linked parallax wrapper for photography and layered display text.
 */
export function ParallaxLayer({
  children,
  className = "",
  yRange = [-30, 30],
  scaleRange,
}: {
  children: ReactNode;
  className?: string;
  yRange?: [number, number];
  scaleRange?: [number, number];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.3,
  });
  const y = useTransform(smoothProgress, [0, 1], yRange);
  const scale = useTransform(
    smoothProgress,
    [0, 1],
    scaleRange ?? [1, 1]
  );

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, scale }} className="w-full h-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Kinetic horizontal ribbon marquee using CSS animation + pause on hover.
 */
export function KineticTicker({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div className={`overflow-hidden whitespace-nowrap select-none ${className}`}>
      <motion.div
        className="inline-flex items-center gap-8"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 28,
        }}
      >
        {repeated.map((item, idx) => (
          <span key={idx} className="inline-flex items-center gap-8">
            <span>{item}</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-current opacity-50" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

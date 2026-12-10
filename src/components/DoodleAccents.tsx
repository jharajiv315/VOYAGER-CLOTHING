"use client";

import { motion } from "framer-motion";

/**
 * Hand-drawn fashion atelier chalk circle that sketches itself around key tags (e.g. DROP 01).
 */
export function DoodleCircleMark({
  className = "",
  delay = 0.65,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <svg
      viewBox="0 0 132 54"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <motion.path
        d="M 18 28 C 12 12, 46 5, 76 7 C 110 9, 126 19, 121 31 C 116 44, 78 49, 44 46 C 17 44, 6 33, 14 21 C 21 12, 44 9, 64 10"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.72 }}
        transition={{
          pathLength: { duration: 1.05, delay, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.2, delay },
        }}
      />
    </svg>
  );
}

/**
 * Organic tailor's pencil underline swoosh for editorial links.
 */
export function DoodleUnderline({
  className = "",
  onScroll = true,
  delay = 0,
}: {
  className?: string;
  onScroll?: boolean;
  delay?: number;
}) {
  return (
    <svg
      viewBox="0 0 120 12"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <motion.path
        d="M 2 7.5 C 34 4.2, 78 9.2, 118 4.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        {...(onScroll
          ? {
              whileInView: { pathLength: 1, opacity: 0.85 },
              viewport: { once: true, amount: 0.5 },
            }
          : {
              animate: { pathLength: 1, opacity: 0.85 },
            })}
        transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/**
 * Hand-sketched atelier drafting callout arrow + notch marks.
 */
export function DoodleCalloutArrow({
  className = "",
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div className={`inline-flex items-center gap-2 pointer-events-none select-none ${className}`}>
      <svg
        width="54"
        height="26"
        viewBox="0 0 54 26"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <motion.path
          d="M 2 20 C 16 18, 30 14, 48 6"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M 40 4 L 49 5.5 L 44 13"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      {label && (
        <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-neutral-600">
          {label}
        </span>
      )}
    </div>
  );
}

/**
 * Hand-drawn pattern drafting bracket & stitch ticks used in editorial splits & PDPs.
 */
export function DoodlePatternSpec({ className = "" }: { className?: string }) {
  return (
    <svg
      width="72"
      height="16"
      viewBox="0 0 72 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <motion.path
        d="M 1 8 L 69 8 M 1 3 L 1 13 M 69 3 L 69 13 M 24 5 L 24 11 M 46 5 L 46 11"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeDasharray="3 2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.55 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/**
 * Bespoke crisp line icons matching the 4-column service strip in the reference.
 */
export function ServiceIcon({
  type,
}: {
  type: "size" | "returns" | "materials" | "checkout";
}) {
  switch (type) {
    case "size":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12c0-2.8 3.6-5 8-5s8 2.2 8 5-3.6 5-8 5-8-2.2-8-5Z" />
          <path d="M18 12v4c0 2.2-3.6 4-8 4s-8-1.8-8-4v-4" />
          <path d="M18 16h4v-3h-4" />
          <circle cx="10" cy="12" r="2.2" />
          <path d="M6 16.5v2M10 17v2M14 16.5v2" />
        </svg>
      );
    case "returns":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3L4 7.5v9L12 21l8-4.5v-9L12 3z" />
          <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5M16 5.25L8 9.75" />
        </svg>
      );
    case "materials":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3L3 8l9 5 9-5-9-5z" />
          <path d="M3 12l9 5 9-5" />
          <path d="M3 16l9 5 9-5" />
        </svg>
      );
    case "checkout":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="11" width="16" height="10" rx="1.5" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          <circle cx="12" cy="16" r="1" fill="currentColor" />
        </svg>
      );
  }
}

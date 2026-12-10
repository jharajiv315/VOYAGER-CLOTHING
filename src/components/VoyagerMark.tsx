"use client";

import Image from "next/image";

interface VoyagerMarkProps {
  className?: string;
  size?: number;
  variant?: "dark" | "light";
  useRawPng?: boolean;
}

/**
 * Renders the VOYAGER geometric orbit-dot emblem.
 * Uses the provided PNG mark on light surfaces and a precision-matched vector
 * for dark/inverted contexts so it stays razor-sharp everywhere.
 */
export function VoyagerMark({
  className = "",
  size = 24,
  variant = "dark",
  useRawPng = false,
}: VoyagerMarkProps) {
  if (useRawPng || variant === "dark") {
    return (
      <span
        className={`inline-flex items-center justify-center shrink-0 ${className}`}
        style={{ width: size, height: size }}
      >
        <Image
          src="/images/voyager-logo.png"
          alt="VOYAGER Emblem"
          width={size}
          height={size}
          className={`w-full h-full object-contain ${
            variant === "light" ? "invert" : "mix-blend-multiply"
          }`}
          priority
        />
      </span>
    );
  }

  // Crisp vector match for dark surfaces
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-label="VOYAGER Emblem"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M 60 15.5 A 36 36 0 1 0 85.5 55"
        stroke="currentColor"
        strokeWidth="10.5"
        strokeLinecap="round"
      />
      <circle cx="77" cy="28" r="6.8" fill="currentColor" />
    </svg>
  );
}

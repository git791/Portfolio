"use client";

import React from "react";

interface StationSignProps {
  stop: number;
  title: string;
  subtitle?: string;
  arrived: boolean;
  highlighted?: boolean;
  highlightLabel?: string;
}

export function StationSign({
  stop,
  title,
  subtitle,
  arrived,
  highlighted = false,
  highlightLabel,
}: StationSignProps) {
  const stopCode = String(stop).padStart(2, "0");

  return (
    <div className="flex flex-wrap items-center gap-3 mb-6">
      <div
        className={`enamel-sign transition-all duration-200 ${
          highlighted ? "ring-2 ring-[var(--lamp)] ring-offset-2 ring-offset-[var(--paper)]" : ""
        }`}
      >
        <span className="font-mono text-xs tracking-widest opacity-75">{stopCode}</span>
        <span className="text-lg sm:text-xl leading-none">{title}</span>
        <span
          aria-label={arrived ? "Station arrived" : "Station ahead"}
          className="inline-block w-2.5 h-2.5 rounded-full transition-colors duration-200"
          style={{
            backgroundColor: arrived ? "var(--clear)" : "var(--lamp)",
            boxShadow: arrived ? "0 0 0 2px rgba(251,249,243,0.45)" : "none",
          }}
        />
      </div>

      {subtitle && (
        <span className="font-mono text-xs uppercase tracking-wider text-[var(--pencil)]">
          {subtitle}
        </span>
      )}

      {highlighted && highlightLabel && (
        <span className="font-mono text-xs px-2 py-0.5 rounded bg-[var(--lamp)]/25 text-[var(--brass)] border border-[var(--brass)]/30">
          Used here: {highlightLabel}
        </span>
      )}
    </div>
  );
}

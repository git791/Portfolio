"use client";

import React, { useEffect, useRef, useState } from "react";
import { DEPARTURES, HACKATHONS_HEADER } from "@/data/signalLineData";
import { StationSign } from "@/components/signal/StationSign";
import { soundEngine } from "@/lib/sound";

interface DeparturesStationProps {
  arrived: boolean;
  highlighted: boolean;
  highlightLabel?: string;
  reducedMotion: boolean;
}

export function DeparturesStation({
  arrived,
  highlighted,
  highlightLabel,
  reducedMotion,
}: DeparturesStationProps) {
  const [flippedOnce, setFlippedOnce] = useState(false);
  const soundPlayedRef = useRef(false);

  useEffect(() => {
    if (arrived && !flippedOnce) {
      setFlippedOnce(true);
      if (!soundPlayedRef.current) {
        soundPlayedRef.current = true;
        soundEngine.paperFlick();
      }
    }
  }, [arrived, flippedOnce]);

  const toneColor = (tone: "clear" | "brass" | "line") => {
    if (tone === "clear") return "var(--clear)";
    if (tone === "brass") return "var(--brass)";
    return "var(--line)";
  };

  return (
    <section
      id="departures"
      aria-labelledby="departures-heading"
      className="py-16 sm:py-20"
    >
      <StationSign
        stop={6}
        title="Departures"
        subtitle="Hackathons and results"
        arrived={arrived}
        highlighted={highlighted}
        highlightLabel={highlightLabel}
      />

      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--clear)] mb-1">
            {HACKATHONS_HEADER}
          </p>
          <h2 id="departures-heading" className="text-3xl sm:text-4xl">
            Daylight Departure Board
          </h2>
        </div>
      </div>

      <div className="station-card overflow-hidden">
        <div className="hidden sm:grid grid-cols-[100px_1.2fr_1fr_auto] gap-4 px-5 py-3 bg-[var(--platform)] border-b border-[var(--rule)] font-mono text-xs uppercase text-[var(--pencil)]">
          <span>Date</span>
          <span>Event</span>
          <span>Project</span>
          <span className="text-right">Result</span>
        </div>

        <div className="divide-y divide-[var(--rule)]">
          {DEPARTURES.map((row, idx) => (
            <div
              key={`${row.event}-${row.date}`}
              className={`px-5 py-3.5 grid grid-cols-1 sm:grid-cols-[100px_1.2fr_1fr_auto] gap-1.5 sm:gap-4 items-center ${
                flippedOnce && !reducedMotion ? "animate-departure-flip" : ""
              }`}
              style={{
                animationDelay: flippedOnce && !reducedMotion ? `${idx * 40}ms` : undefined,
              }}
            >
              <span className="font-mono text-xs text-[var(--pencil)]">{row.date}</span>
              <span className="font-semibold text-sm sm:text-base text-[var(--ink)] flex items-center gap-2">
                {row.pinned && (
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: toneColor(row.tone) }}
                    title="Pinned result"
                  />
                )}
                {row.event}
              </span>
              <span className="text-sm text-[var(--pencil)]">{row.project}</span>
              <span
                className="font-mono text-xs font-semibold sm:text-right"
                style={{ color: toneColor(row.tone) }}
              >
                {row.result}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

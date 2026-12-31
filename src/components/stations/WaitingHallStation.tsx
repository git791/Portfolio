"use client";

import React from "react";
import { WAITING_HALL_EVENTS } from "@/data/signalLineData";
import { StationSign } from "@/components/signal/StationSign";

interface WaitingHallStationProps {
  arrived: boolean;
  highlighted: boolean;
  highlightLabel?: string;
}

export function WaitingHallStation({
  arrived,
  highlighted,
  highlightLabel,
}: WaitingHallStationProps) {
  return (
    <section
      id="waiting-hall"
      aria-labelledby="waiting-hall-heading"
      className="py-16 sm:py-20"
    >
      <StationSign
        stop={7}
        title="Waiting Hall"
        subtitle="Events organised"
        arrived={arrived}
        highlighted={highlighted}
        highlightLabel={highlightLabel}
      />

      <h2 id="waiting-hall-heading" className="text-3xl sm:text-4xl mb-6">
        Concourse Noticeboard
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {WAITING_HALL_EVENTS.map((ev) => (
          <article
            key={ev.id}
            className="station-card p-5 flex flex-col justify-between border-t-4 border-t-[var(--line)]"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] uppercase text-[var(--pencil)] mb-3">
                <span>{ev.platform}</span>
                <span>{ev.date}</span>
              </div>
              <h3 className="text-2xl mb-2">{ev.title}</h3>
            </div>

            <div className="pt-3 mt-4 border-t border-[var(--rule)] flex items-center justify-between font-mono text-xs">
              <span className="text-[var(--line)] font-semibold">{ev.role}</span>
              <span className="text-[var(--pencil)]">{ev.scale}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

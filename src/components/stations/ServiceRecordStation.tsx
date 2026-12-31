"use client";

import React, { useState } from "react";
import { SERVICE_RECORD } from "@/data/signalLineData";
import { StationSign } from "@/components/signal/StationSign";

interface ServiceRecordStationProps {
  arrived: boolean;
  highlighted: boolean;
  highlightLabel?: string;
}

export function ServiceRecordStation({
  arrived,
  highlighted,
  highlightLabel,
}: ServiceRecordStationProps) {
  const [selectedId, setSelectedId] = useState<string>(SERVICE_RECORD[0].id);
  const selected =
    SERVICE_RECORD.find((item) => item.id === selectedId) ?? SERVICE_RECORD[0];

  return (
    <section
      id="service-record"
      aria-labelledby="service-heading"
      className="py-16 sm:py-20"
    >
      <StationSign
        stop={2}
        title="Service Record"
        subtitle="Experience and leadership"
        arrived={arrived}
        highlighted={highlighted}
        highlightLabel={highlightLabel}
      />

      <h2 id="service-heading" className="text-3xl sm:text-4xl mb-6">
        Duty Roster
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Vertical Timetable */}
        <div
          role="listbox"
          aria-label="Service record roles"
          className="lg:col-span-7 station-card divide-y divide-[var(--rule)] overflow-hidden"
        >
          {SERVICE_RECORD.map((item) => {
            const isSelected = item.id === selected.id;
            return (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => setSelectedId(item.id)}
                className={`w-full text-left px-4 py-3.5 grid grid-cols-[auto_1fr_auto] gap-3 items-center transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[var(--platform)]"
                    : "hover:bg-[var(--paper)]/70"
                }`}
              >
                <span
                  title={item.current ? "Current role" : "Completed"}
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{
                    backgroundColor: item.current ? "var(--clear)" : "var(--pencil)",
                    opacity: item.current ? 1 : 0.45,
                  }}
                />
                <div className="min-w-0">
                  <div className="font-semibold text-sm sm:text-base text-[var(--ink)] truncate">
                    {item.role}
                  </div>
                  <div className="text-xs sm:text-sm text-[var(--pencil)] truncate">
                    {item.where}
                  </div>
                </div>
                <span className="font-mono text-xs text-[var(--pencil)] whitespace-nowrap">
                  {item.when}
                </span>
              </button>
            );
          })}
        </div>

        {/* Detail Panel beside it */}
        <aside className="lg:col-span-5 station-card p-6 sm:p-7 lg:sticky lg:top-8">
          <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--rule)]">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--pencil)]">
              Selected Posting
            </span>
            <span
              className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-0.5 rounded-full"
              style={{
                backgroundColor: selected.current
                  ? "rgba(31, 107, 67, 0.12)"
                  : "rgba(79, 91, 96, 0.12)",
                color: selected.current ? "var(--clear)" : "var(--pencil)",
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor: selected.current ? "var(--clear)" : "var(--pencil)",
                }}
              />
              {selected.current ? "Active" : "Completed"}
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl mb-1">{selected.role}</h3>
          <p className="font-mono text-xs text-[var(--line)] mb-4">
            {selected.where} · {selected.when}
          </p>

          <p className="text-base text-[var(--ink)] mb-4">{selected.summary}</p>

          <ul className="space-y-2 border-t border-[var(--rule)] pt-4">
            {selected.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm text-[var(--pencil)]">
                <span className="font-mono text-[var(--line)] mt-0.5">→</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

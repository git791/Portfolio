"use client";

import React from "react";
import { STATIONS } from "@/data/signalLineData";

interface RouteMapProps {
  activeStop: number;
  highlightedStations: string[];
  selectedSkill: string | null;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onClearSkill: () => void;
}

export function RouteMap({
  activeStop,
  highlightedStations,
  selectedSkill,
  soundEnabled,
  onToggleSound,
  onClearSkill,
}: RouteMapProps) {
  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Desktop slim route map (right edge) */}
      <aside
        aria-label="Route map"
        className="hidden lg:flex fixed right-4 xl:right-6 top-1/2 -translate-y-1/2 z-30 flex-col gap-2 w-48 station-card p-3"
      >
        <div className="flex items-center justify-between border-b border-[var(--rule)] pb-2 mb-1">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--pencil)]">
            Route Map
          </span>
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            className="font-mono text-[11px] px-2 py-0.5 rounded border border-[var(--rule)] hover:border-[var(--line)] transition-colors cursor-pointer"
            style={{
              backgroundColor: soundEnabled ? "var(--clear)" : "var(--paper)",
              color: soundEnabled ? "var(--card)" : "var(--ink)",
            }}
          >
            {soundEnabled ? "Sound: On" : "Sound: Off"}
          </button>
        </div>

        {selectedSkill && (
          <div className="flex items-center justify-between gap-1 px-2 py-1 rounded bg-[var(--lamp)]/20 border border-[var(--brass)]/30 text-[11px] font-mono">
            <span className="truncate text-[var(--brass)]">{selectedSkill}</span>
            <button
              type="button"
              onClick={onClearSkill}
              className="text-[var(--ink)] hover:text-[var(--stop)] font-bold cursor-pointer"
              aria-label="Clear selected skill"
            >
              ×
            </button>
          </div>
        )}

        <nav aria-label="Station stops" className="flex flex-col gap-1">
          {STATIONS.map((s) => {
            const isActive = activeStop === s.stop;
            const isLit = highlightedStations.includes(s.id);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => jumpTo(s.id)}
                className={`group flex items-center gap-2 text-left px-2 py-1 rounded text-xs transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[var(--ink)] text-[var(--card)]"
                    : isLit
                    ? "bg-[var(--lamp)]/25 text-[var(--ink)]"
                    : "hover:bg-[var(--platform)] text-[var(--ink)]"
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0 transition-colors"
                  style={{
                    backgroundColor: isActive
                      ? "var(--clear)"
                      : isLit
                      ? "var(--lamp)"
                      : "var(--pencil)",
                  }}
                />
                <span className="font-mono text-[10px] opacity-70">
                  {String(s.stop).padStart(2, "0")}
                </span>
                <span className="truncate font-medium">{s.sign}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile bottom route bar */}
      <nav
        aria-label="Mobile route map"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[var(--card)]/95 backdrop-blur-sm border-t border-[var(--rule)] px-3 py-2 flex items-center gap-2"
      >
        <div className="flex-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {STATIONS.map((s) => {
            const isActive = activeStop === s.stop;
            const isLit = highlightedStations.includes(s.id);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => jumpTo(s.id)}
                className={`shrink-0 px-2.5 py-1 rounded font-mono text-[11px] border transition-colors ${
                  isActive
                    ? "bg-[var(--ink)] text-[var(--card)] border-[var(--ink)]"
                    : isLit
                    ? "bg-[var(--lamp)]/30 text-[var(--ink)] border-[var(--brass)]"
                    : "bg-[var(--paper)] text-[var(--ink)] border-[var(--rule)]"
                }`}
              >
                {String(s.stop).padStart(2, "0")} {s.sign}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          className="shrink-0 font-mono text-[11px] px-2.5 py-1 rounded border border-[var(--rule)]"
          style={{
            backgroundColor: soundEnabled ? "var(--clear)" : "var(--paper)",
            color: soundEnabled ? "var(--card)" : "var(--ink)",
          }}
        >
          {soundEnabled ? "Sound On" : "Sound Off"}
        </button>
      </nav>
    </>
  );
}

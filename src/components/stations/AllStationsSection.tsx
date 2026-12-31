"use client";

import React, { useMemo, useState } from "react";
import { ALL_STATIONS_PROJECTS, LINES, LineId } from "@/data/signalLineData";
import { StationSign } from "@/components/signal/StationSign";

interface AllStationsProps {
  arrived: boolean;
  highlighted: boolean;
  highlightLabel?: string;
}

type FilterLine = "all" | LineId | "other";

export function AllStationsSection({
  arrived,
  highlighted,
  highlightLabel,
}: AllStationsProps) {
  const [query, setQuery] = useState("");
  const [filterLine, setFilterLine] = useState<FilterLine>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_STATIONS_PROJECTS.filter((p) => {
      const matchesLine = filterLine === "all" || p.line === filterLine;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q));
      return matchesLine && matchesQuery;
    });
  }, [query, filterLine]);

  const filterButtons: { id: FilterLine; label: string }[] = [
    { id: "all", label: "All" },
    { id: "agents", label: "Agents" },
    { id: "voice", label: "Voice & Language" },
    { id: "civic", label: "Civic" },
    { id: "games", label: "Games" },
    { id: "other", label: "Others" },
  ];

  return (
    <section
      id="all-stations"
      aria-labelledby="all-stations-heading"
      className="py-16 sm:py-20"
    >
      <StationSign
        stop={4}
        title="All Stations"
        subtitle="Every other project"
        arrived={arrived}
        highlighted={highlighted}
        highlightLabel={highlightLabel}
      />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <h2 id="all-stations-heading" className="text-3xl sm:text-4xl">
            Branch Lines &amp; Local Stops
          </h2>
          <p className="text-sm text-[var(--pencil)] mt-1">
            {filtered.length} of {ALL_STATIONS_PROJECTS.length} builds shown.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name or tech…"
            aria-label="Search projects"
            className="px-3 py-1.5 rounded border border-[var(--rule)] bg-[var(--card)] font-mono text-xs text-[var(--ink)] placeholder:text-[var(--pencil)]"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter by line">
        {filterButtons.map((btn) => {
          const active = filterLine === btn.id;
          return (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilterLine(btn.id)}
              aria-pressed={active}
              className={`px-3 py-1 rounded-full font-mono text-xs border transition-colors cursor-pointer ${
                active
                  ? "bg-[var(--ink)] text-[var(--card)] border-[var(--ink)]"
                  : "bg-[var(--card)] text-[var(--ink)] border-[var(--rule)] hover:border-[var(--line)]"
              }`}
            >
              {btn.label}
            </button>
          );
        })}
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block station-card overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[var(--rule)] bg-[var(--platform)]/60 font-mono text-xs uppercase text-[var(--pencil)]">
              <th className="py-3 px-4">Project</th>
              <th className="py-3 px-4">Year</th>
              <th className="py-3 px-4">Line</th>
              <th className="py-3 px-4">Tech</th>
              <th className="py-3 px-4 text-right">Link</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--rule)] text-sm">
            {filtered.map((p) => {
              const lineColor = p.line === "other" ? "var(--pencil)" : LINES[p.line].color;
              return (
                <tr key={p.name} className="hover:bg-[var(--paper)]/60 transition-colors">
                  <td className="py-3 px-4 font-semibold text-[var(--ink)]">{p.name}</td>
                  <td className="py-3 px-4 font-mono text-xs text-[var(--pencil)]">{p.year}</td>
                  <td className="py-3 px-4">
                    <span
                      className="inline-flex items-center gap-1.5 font-mono text-xs"
                      style={{ color: lineColor }}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: lineColor }}
                      />
                      {p.categoryLabel}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-[var(--pencil)]">
                    {p.tech.join(" · ")}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-xs space-x-2 whitespace-nowrap">
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[var(--clear)] hover:underline"
                      >
                        Live ↗
                      </a>
                    )}
                    {p.codeUrl ? (
                      <a
                        href={p.codeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[var(--line)] hover:underline"
                      >
                        Code ↗
                      </a>
                    ) : (
                      !p.liveUrl && <span className="text-[var(--pencil)]">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {filtered.map((p) => {
          const lineColor = p.line === "other" ? "var(--pencil)" : LINES[p.line].color;
          return (
            <div key={p.name} className="station-card p-4 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="font-semibold text-base">{p.name}</div>
                <span className="font-mono text-xs text-[var(--pencil)]">{p.year}</span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-xs" style={{ color: lineColor }}>
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: lineColor }} />
                <span>{p.categoryLabel}</span>
              </div>
              <div className="font-mono text-xs text-[var(--pencil)]">{p.tech.join(" · ")}</div>
              {(p.liveUrl || p.codeUrl) && (
                <div className="pt-2 border-t border-[var(--rule)] flex gap-3 font-mono text-xs">
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noreferrer" className="text-[var(--clear)]">
                      Live ↗
                    </a>
                  )}
                  {p.codeUrl && (
                    <a href={p.codeUrl} target="_blank" rel="noreferrer" className="text-[var(--line)]">
                      Code ↗
                    </a>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

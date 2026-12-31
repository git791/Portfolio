"use client";

import React from "react";
import { LINES, SKILL_GROUPS, SkillNode, STATIONS } from "@/data/signalLineData";
import { StationSign } from "@/components/signal/StationSign";
import { soundEngine } from "@/lib/sound";

interface TheLinesStationProps {
  arrived: boolean;
  selectedSkill: SkillNode | null;
  onSelectSkill: (skill: SkillNode | null) => void;
}

export function TheLinesStation({
  arrived,
  selectedSkill,
  onSelectSkill,
}: TheLinesStationProps) {
  const handlePick = (skill: SkillNode) => {
    soundEngine.ticketPunch();
    if (selectedSkill?.name === skill.name) {
      onSelectSkill(null);
    } else {
      onSelectSkill(skill);
    }
  };

  return (
    <section
      id="the-lines"
      aria-labelledby="lines-heading"
      className="py-16 sm:py-20"
    >
      <StationSign stop={5} title="The Lines" subtitle="Skills" arrived={arrived} />

      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h2 id="lines-heading" className="text-3xl sm:text-4xl">
            System Transit Map
          </h2>
          <p className="text-sm sm:text-base text-[var(--pencil)] mt-1">
            Pick any station node below to light up the stops on the route map that use it.
          </p>
        </div>

        {selectedSkill && (
          <div className="station-card px-4 py-2.5 flex flex-wrap items-center gap-3 text-xs font-mono">
            <span className="font-semibold text-[var(--ink)]">{selectedSkill.name}</span>
            <span className="text-[var(--pencil)]">
              Lights {selectedSkill.stations.length} stops · Used in{" "}
              {selectedSkill.usedIn.join(", ")}
            </span>
            <button
              type="button"
              onClick={() => onSelectSkill(null)}
              className="text-[var(--stop)] hover:underline cursor-pointer"
            >
              Clear
            </button>
          </div>
        )}
      </div>

      {/* Transit Map Layout (no progress bars, no percentages) */}
      <div className="station-card p-6 sm:p-8 space-y-7">
        {SKILL_GROUPS.map((group) => {
          const trackColor = LINES[group.line]?.color ?? "var(--line)";
          return (
            <div key={group.id} className="relative">
              <div className="flex items-center gap-3 mb-3">
                <span
                  className="w-3.5 h-3.5 rounded-full shrink-0"
                  style={{ backgroundColor: trackColor }}
                />
                <h3 className="text-2xl">{group.label}</h3>
              </div>

              <div className="relative pl-4 sm:pl-6">
                {/* Horizontal transit track */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute left-6 right-6 top-1/2 -translate-y-1/2 h-1 rounded-full opacity-35"
                  style={{ backgroundColor: trackColor }}
                />

                <div className="relative flex flex-wrap gap-2.5 sm:gap-3">
                  {group.skills.map((skill) => {
                    const isSelected = selectedSkill?.name === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => handlePick(skill)}
                        aria-pressed={isSelected}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border font-mono text-xs transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "bg-[var(--ink)] text-[var(--card)] border-[var(--ink)] shadow-sm scale-[1.03]"
                            : "bg-[var(--card)] text-[var(--ink)] border-[var(--rule)] hover:border-[var(--line)]"
                        }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full border-2"
                          style={{
                            backgroundColor: isSelected ? "var(--lamp)" : "var(--card)",
                            borderColor: isSelected ? "var(--lamp)" : trackColor,
                          }}
                        />
                        <span>{skill.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}

        {selectedSkill && (
          <div className="pt-4 border-t border-[var(--rule)] flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="text-[var(--pencil)]">Connected stops:</span>
            {selectedSkill.stations.map((stId) => {
              const st = STATIONS.find((s) => s.id === stId);
              if (!st) return null;
              return (
                <a
                  key={stId}
                  href={`#${st.id}`}
                  className="px-2.5 py-1 rounded bg-[var(--lamp)]/25 text-[var(--brass)] border border-[var(--brass)]/30 hover:bg-[var(--lamp)]/40"
                >
                  {String(st.stop).padStart(2, "0")} {st.sign}
                </a>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

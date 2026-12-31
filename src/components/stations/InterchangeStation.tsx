"use client";

import React, { useState } from "react";
import { FLAGSHIP_PROJECTS, FlagshipProject, LINES } from "@/data/signalLineData";
import { StationSign } from "@/components/signal/StationSign";
import { FlagshipSimulation } from "@/components/simulations/FlagshipSimulations";
import { soundEngine } from "@/lib/sound";

interface InterchangeStationProps {
  arrived: boolean;
  highlighted: boolean;
  highlightLabel?: string;
}

export function InterchangeStation({
  arrived,
  highlighted,
  highlightLabel,
}: InterchangeStationProps) {
  const [openProject, setOpenProject] = useState<FlagshipProject | null>(null);

  const handleOpen = (project: FlagshipProject) => {
    soundEngine.ticketPunch();
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (typeof doc.startViewTransition === "function") {
      doc.startViewTransition(() => setOpenProject(project));
    } else {
      setOpenProject(project);
    }
  };

  const handleClose = () => {
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (typeof doc.startViewTransition === "function") {
      doc.startViewTransition(() => setOpenProject(null));
    } else {
      setOpenProject(null);
    }
  };

  return (
    <section
      id="interchange"
      aria-labelledby="interchange-heading"
      className="py-16 sm:py-20"
    >
      <StationSign
        stop={3}
        title="Interchange"
        subtitle="Six flagship projects"
        arrived={arrived}
        highlighted={highlighted}
        highlightLabel={highlightLabel}
      />

      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <h2 id="interchange-heading" className="text-3xl sm:text-4xl">
            Mainline Junctions
          </h2>
          <p className="text-sm sm:text-base text-[var(--pencil)] mt-1">
            Open any card for the five-part case study and a small interactive simulation.
          </p>
        </div>
      </div>

      {/* Six cards, three across on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FLAGSHIP_PROJECTS.map((project) => (
          <article
            key={project.id}
            className="station-card flex flex-col justify-between p-5 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div>
              {/* Schematic Preview Header (honest representation, no fake screenshots) */}
              <div className="rounded border border-[var(--rule)] bg-[var(--platform)]/65 p-3 mb-4">
                <div className="flex items-center justify-between font-mono text-[11px] text-[var(--pencil)] mb-2">
                  <span>{project.stationCode}</span>
                  <span>{project.team}</span>
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {project.lines.map((lineId) => (
                    <span
                      key={lineId}
                      className="font-mono text-[10px] uppercase px-2 py-0.5 rounded text-[var(--card)]"
                      style={{ backgroundColor: LINES[lineId].color }}
                    >
                      {LINES[lineId].label}
                    </span>
                  ))}
                </div>
              </div>

              <h3 className="text-3xl mb-1">{project.title}</h3>
              <p className="text-sm font-medium text-[var(--ink)] mb-2">
                {project.oneLine}
              </p>
              <p className="font-mono text-xs text-[var(--clear)] mb-4">
                ✓ {project.proof}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--paper)] border border-[var(--rule)] text-[var(--pencil)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[var(--rule)] flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleOpen(project)}
                className="font-mono text-xs font-semibold text-[var(--line)] hover:underline cursor-pointer"
              >
                Open case study →
              </button>

              <div className="flex items-center gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs px-2.5 py-1 rounded-full bg-[var(--clear)] text-[var(--card)] hover:opacity-90"
                  >
                    Live
                  </a>
                )}
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs px-2.5 py-1 rounded-full bg-[var(--paper)] border border-[var(--rule)] text-[var(--ink)] hover:border-[var(--ink)]"
                >
                  Code
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Expanded Case Study Modal */}
      {openProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${openProject.title} case study`}
          className="fixed inset-0 z-50 bg-[var(--ink)]/55 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <div
            className="station-card max-w-3xl w-full p-6 sm:p-8 max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--rule)] pb-4 mb-5">
              <div>
                <div className="font-mono text-xs text-[var(--pencil)]">
                  {openProject.stationCode} · {openProject.team}
                </div>
                <h3 className="text-4xl mt-1">{openProject.title}</h3>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="font-mono text-xs px-3 py-1.5 rounded border border-[var(--rule)] hover:border-[var(--ink)] cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="space-y-4 text-sm sm:text-base">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--pencil)] mb-1">
                  1. Problem
                </h4>
                <p>{openProject.caseStudy.problem}</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--pencil)] mb-1">
                  2. How it works
                </h4>
                <p>{openProject.caseStudy.howItWorks}</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--pencil)] mb-1">
                  3. What I did
                </h4>
                <p>{openProject.caseStudy.whatIDid}</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--clear)] mb-1">
                  4. Proof
                </h4>
                <p>{openProject.caseStudy.proof}</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--pencil)] mb-1">
                  5. What I&apos;d fix next
                </h4>
                <p>{openProject.caseStudy.whatIdFixNext}</p>
              </div>
            </div>

            {/* Interactive Simulation Box */}
            <div className="mt-6 p-4 sm:p-5 rounded border border-[var(--line)]/40 bg-[var(--platform)]/50">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--ink)] text-[var(--card)]">
                  Small Simulation
                </span>
                <span className="font-mono text-[11px] text-[var(--pencil)]">
                  {openProject.simulationLabel}
                </span>
              </div>
              <FlagshipSimulation id={openProject.id} />
            </div>

            <div className="mt-6 pt-4 border-t border-[var(--rule)] flex flex-wrap gap-3">
              {openProject.liveUrl && (
                <a
                  href={openProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs px-4 py-2 rounded-full bg-[var(--clear)] text-[var(--card)]"
                >
                  Open Live Site ↗
                </a>
              )}
              <a
                href={openProject.codeUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs px-4 py-2 rounded-full bg-[var(--ink)] text-[var(--card)]"
              >
                View Source Code ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

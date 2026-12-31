"use client";

import React, { useRef, useState } from "react";
import { ALL_COURSES, MAIN_CERTIFICATIONS } from "@/data/signalLineData";
import { StationSign } from "@/components/signal/StationSign";
import { soundEngine } from "@/lib/sound";

interface TicketRailStationProps {
  arrived: boolean;
  highlighted: boolean;
  highlightLabel?: string;
  reducedMotion: boolean;
}

export function TicketRailStation({
  arrived,
  highlighted,
  highlightLabel,
  reducedMotion,
}: TicketRailStationProps) {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [coursesOpen, setCoursesOpen] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{ active: boolean; startX: number; scrollLeft: number }>({
    active: false,
    startX: 0,
    scrollLeft: 0,
  });

  const toggleTicket = (id: string) => {
    soundEngine.ticketPunch();
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!railRef.current) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: railRef.current.scrollLeft,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !railRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    railRef.current.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const onPointerUp = () => {
    dragState.current.active = false;
  };

  return (
    <section
      id="ticket-rail"
      aria-labelledby="ticket-rail-heading"
      className="py-16 sm:py-20"
    >
      <StationSign
        stop={8}
        title="Ticket Rail"
        subtitle="Certifications and courses"
        arrived={arrived}
        highlighted={highlighted}
        highlightLabel={highlightLabel}
      />

      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h2 id="ticket-rail-heading" className="text-3xl sm:text-4xl">
            Validated Credentials
          </h2>
          <p className="text-sm text-[var(--pencil)] mt-1">
            Drag the rail or pick any punched ticket to turn it over.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.paperFlick();
            setCoursesOpen((o) => !o);
          }}
          aria-expanded={coursesOpen}
          className="px-4 py-2 rounded-full bg-[var(--card)] border border-[var(--rule)] hover:border-[var(--line)] font-mono text-xs cursor-pointer"
        >
          {coursesOpen ? "Hide All courses ↑" : `All courses (${ALL_COURSES.length}) ↓`}
        </button>
      </div>

      {/* Horizontal Punched Ticket Rail */}
      <div
        ref={railRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className="flex gap-5 overflow-x-auto pb-4 cursor-grab active:cursor-grabbing select-none"
      >
        {MAIN_CERTIFICATIONS.map((cert) => {
          const isFlipped = !!flippedIds[cert.id];
          return (
            <div
              key={cert.id}
              className="shrink-0 w-72 h-48 perspective-1000"
            >
              <button
                type="button"
                onClick={() => toggleTicket(cert.id)}
                aria-pressed={isFlipped}
                className={`relative w-full h-full text-left preserve-3d cursor-pointer ${
                  reducedMotion ? "" : "transition-transform duration-500"
                } ${isFlipped ? "rotate-y-180" : ""} ${
                  !isFlipped ? "hover:-translate-y-1" : ""
                }`}
              >
                {/* Front of ticket */}
                <div className="absolute inset-0 backface-hidden railway-ticket p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[var(--pencil)]">
                    <span>{cert.serial}</span>
                    <span>{cert.date}</span>
                  </div>

                  <div>
                    <h3 className="text-2xl leading-tight mb-1">{cert.title}</h3>
                    {cert.badgeNote && (
                      <p className="font-mono text-[11px] text-[var(--brass)] font-semibold">
                        {cert.badgeNote}
                      </p>
                    )}
                  </div>

                  <div className="ticket-perforation pt-2.5 flex items-center justify-between font-mono text-xs">
                    <span className="text-[var(--line)] font-semibold">{cert.issuer}</span>
                    <span className="text-[var(--pencil)]">Flip ↻</span>
                  </div>
                </div>

                {/* Back of ticket */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 railway-ticket bg-[var(--platform)] p-5 flex flex-col justify-between">
                  <div className="font-mono text-[11px] uppercase text-[var(--pencil)]">
                    Credential Check · {cert.serial}
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-semibold">{cert.title}</div>
                    <div className="font-mono text-xs text-[var(--pencil)]">
                      Issuer: {cert.issuer} · {cert.date}
                    </div>
                  </div>
                  <div className="ticket-perforation pt-2.5 flex items-center justify-between font-mono text-xs">
                    {cert.verifyUrl ? (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-[var(--clear)] font-semibold hover:underline"
                      >
                        Verify link ↗
                      </a>
                    ) : (
                      <span className="text-[var(--pencil)]">Issued {cert.date}</span>
                    )}
                    <span className="text-[var(--pencil)]">Return ↺</span>
                  </div>
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* All courses drawer */}
      {coursesOpen && (
        <div className="mt-6 station-card p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-[var(--rule)]">
            <h3 className="text-2xl">Courses &amp; Challenges</h3>
            <span className="font-mono text-xs text-[var(--pencil)]">
              Coursework &amp; challenge completions
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ALL_COURSES.map((course) => (
              <div
                key={course.title}
                className="p-3 rounded border border-[var(--rule)] bg-[var(--paper)] flex items-start justify-between gap-3"
              >
                <div>
                  <div className="font-semibold text-sm">{course.title}</div>
                  <div className="font-mono text-xs text-[var(--pencil)] mt-0.5">
                    {course.issuer} · {course.date}
                  </div>
                </div>
                <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-[var(--card)] border border-[var(--rule)] text-[var(--pencil)] shrink-0">
                  {course.kind}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

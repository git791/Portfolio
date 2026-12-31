"use client";

import React, { useEffect, useRef, useState } from "react";
import { SkillNode, STATIONS } from "@/data/signalLineData";
import { soundEngine } from "@/lib/sound";
import { RouteMap } from "@/components/signal/RouteMap";
import { HandcarRail } from "@/components/signal/HandcarRail";
import { OpeningSignal } from "@/components/stations/OpeningSignal";
import { OriginStation } from "@/components/stations/OriginStation";
import { ServiceRecordStation } from "@/components/stations/ServiceRecordStation";
import { InterchangeStation } from "@/components/stations/InterchangeStation";
import { AllStationsSection } from "@/components/stations/AllStationsSection";
import { TheLinesStation } from "@/components/stations/TheLinesStation";
import { DeparturesStation } from "@/components/stations/DeparturesStation";
import { WaitingHallStation } from "@/components/stations/WaitingHallStation";
import { TicketRailStation } from "@/components/stations/TicketRailStation";
import { TicketCounterStation } from "@/components/stations/TicketCounterStation";

export function SignalLineShell() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeStop, setActiveStop] = useState(0);
  const [arrivedStops, setArrivedStops] = useState<Record<number, boolean>>({ 0: true });
  const [selectedSkill, setSelectedSkill] = useState<SkillNode | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const chimePlayedRef = useRef(false);

  useEffect(() => {
    setSoundEnabled(soundEngine.isEnabled());

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMqChange);

    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const next = Math.min(1, Math.max(0, window.scrollY / docHeight));
        setScrollProgress(next);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const station = STATIONS.find((s) => s.id === entry.target.id);
            if (station) {
              setActiveStop(station.stop);
              setArrivedStops((prev) => ({ ...prev, [station.stop]: true }));
              if (station.isFlagship && !chimePlayedRef.current) {
                chimePlayedRef.current = true;
                soundEngine.stationChime();
              }
            }
          }
        });
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: 0.01 }
    );

    STATIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => {
      mq.removeEventListener("change", onMqChange);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const toggleSound = () => {
    const next = !soundEnabled;
    soundEngine.setEnabled(next);
    setSoundEnabled(next);
    if (next) {
      soundEngine.ticketPunch();
    }
  };

  const highlightedStations = selectedSkill ? selectedSkill.stations : [];
  const isLit = (stationId: string) => highlightedStations.includes(stationId);

  return (
    <div className="relative min-h-screen pb-16 lg:pb-0">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#origin"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded focus:bg-[var(--ink)] focus:text-[var(--card)] font-mono text-xs"
      >
        Skip to stations
      </a>

      {/* Continuous SVG Signal Line along left track */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-3 sm:left-5 lg:left-9 top-0 bottom-0 w-4 z-10"
      >
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 16 1000">
          {/* Background track bed */}
          <line
            x1="8"
            y1="0"
            x2="8"
            y2="1000"
            stroke="#17242D"
            strokeOpacity="0.14"
            strokeWidth="2"
            strokeDasharray="4 6"
          />
          {/* Drawn teal Signal Line */}
          <line
            x1="8"
            y1="0"
            x2="8"
            y2="1000"
            stroke="#0E6668"
            strokeWidth="3.5"
            strokeDasharray="1000"
            strokeDashoffset={reducedMotion ? 0 : 1000 - scrollProgress * 1000}
          />
        </svg>
      </div>

      {/* Tiny 3D Handcar riding the line */}
      <HandcarRail
        progress={scrollProgress}
        activeStop={activeStop}
        reducedMotion={reducedMotion}
      />

      {/* Slim Route Map */}
      <RouteMap
        activeStop={activeStop}
        highlightedStations={highlightedStations}
        selectedSkill={selectedSkill?.name ?? null}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onClearSkill={() => setSelectedSkill(null)}
      />

      {/* Main Content Container (indented from left rail and right route map) */}
      <main className="max-w-5xl mx-auto pl-9 pr-4 sm:pl-14 sm:pr-8 lg:pl-20 lg:pr-56">
        <OpeningSignal reducedMotion={reducedMotion} />

        <OriginStation
          arrived={!!arrivedStops[1]}
          highlighted={isLit("origin")}
          highlightLabel={selectedSkill?.name}
        />

        <ServiceRecordStation
          arrived={!!arrivedStops[2]}
          highlighted={isLit("service-record")}
          highlightLabel={selectedSkill?.name}
        />

        <InterchangeStation
          arrived={!!arrivedStops[3]}
          highlighted={isLit("interchange")}
          highlightLabel={selectedSkill?.name}
        />

        <AllStationsSection
          arrived={!!arrivedStops[4]}
          highlighted={isLit("all-stations")}
          highlightLabel={selectedSkill?.name}
        />

        <TheLinesStation
          arrived={!!arrivedStops[5]}
          selectedSkill={selectedSkill}
          onSelectSkill={setSelectedSkill}
        />

        <DeparturesStation
          arrived={!!arrivedStops[6]}
          highlighted={isLit("departures")}
          highlightLabel={selectedSkill?.name}
          reducedMotion={reducedMotion}
        />

        <WaitingHallStation
          arrived={!!arrivedStops[7]}
          highlighted={isLit("waiting-hall")}
          highlightLabel={selectedSkill?.name}
        />

        <TicketRailStation
          arrived={!!arrivedStops[8]}
          highlighted={isLit("ticket-rail")}
          highlightLabel={selectedSkill?.name}
          reducedMotion={reducedMotion}
        />

        <TicketCounterStation
          arrived={!!arrivedStops[9]}
          highlighted={isLit("ticket-counter")}
          highlightLabel={selectedSkill?.name}
        />
      </main>
    </div>
  );
}

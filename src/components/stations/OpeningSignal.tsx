"use client";

import React, { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/signalLineData";
import { SemaphoreSignal } from "@/components/signal/SemaphoreSignal";
import { soundEngine } from "@/lib/sound";

interface OpeningSignalProps {
  reducedMotion: boolean;
  onCleared?: () => void;
}

export function OpeningSignal({ reducedMotion, onCleared }: OpeningSignalProps) {
  const [phase, setPhase] = useState<"merging" | "cleared">(
    reducedMotion ? "cleared" : "merging"
  );
  const [showResumeModal, setShowResumeModal] = useState(false);
  const clunkPlayedRef = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      setPhase("cleared");
      onCleared?.();
      return;
    }

    // Play once per visit if already seen in this session
    try {
      if (window.sessionStorage.getItem("signal-opening-played") === "true") {
        setPhase("cleared");
        onCleared?.();
        return;
      }
    } catch {
      // ignore
    }

    const finishOpening = () => {
      setPhase("cleared");
      if (!clunkPlayedRef.current) {
        clunkPlayedRef.current = true;
        soundEngine.signalClunk();
      }
      try {
        window.sessionStorage.setItem("signal-opening-played", "true");
      } catch {
        // ignore
      }
      onCleared?.();
    };

    const timer = window.setTimeout(finishOpening, 1800);

    const skipOnInput = () => {
      window.clearTimeout(timer);
      finishOpening();
    };

    window.addEventListener("wheel", skipOnInput, { once: true, passive: true });
    window.addEventListener("touchstart", skipOnInput, { once: true, passive: true });
    window.addEventListener("keydown", skipOnInput, { once: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("wheel", skipOnInput);
      window.removeEventListener("touchstart", skipOnInput);
      window.removeEventListener("keydown", skipOnInput);
    };
  }, [reducedMotion, onCleared]);

  const isCleared = phase === "cleared";

  return (
    <section
      id="signal"
      aria-label="Opening signal"
      className="relative min-h-[88vh] flex items-center py-12 sm:py-16"
    >
      <div className="w-full grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-center">
        {/* Left: 3D Semaphore Signal */}
        <div className="flex flex-col items-center md:items-start">
          <SemaphoreSignal cleared={isCleared} reducedMotion={reducedMotion} />
          <div className="mt-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--pencil)]">
            <span
              className="w-2.5 h-2.5 rounded-full transition-colors duration-200"
              style={{ backgroundColor: isCleared ? "var(--clear)" : "var(--lamp)" }}
            />
            <span>{isCleared ? "Signal Clear" : "Checking Signal…"}</span>
          </div>
        </div>

        {/* Right: Merging ink lines + real HTML headline */}
        <div className="relative">
          {/* Three shaky ink lines -> one clean teal line */}
          <div className="mb-5 relative overflow-hidden" aria-hidden="true">
            <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--pencil)] mb-2">
              <span className="font-mono">English</span>
              <span style={{ fontFamily: "var(--font-devanagari)" }}>हिन्दी</span>
              <span style={{ fontFamily: "var(--font-kannada)" }}>ಕನ್ನಡ</span>
              <span className="font-mono text-[11px] opacity-75">
                {isCleared ? "→ 1 verified signal" : "→ merging…"}
              </span>
            </div>

            <svg
              viewBox="0 0 640 56"
              className="w-full max-w-xl h-14 overflow-visible"
              preserveAspectRatio="none"
            >
              {/* Line 1: English (noisy -> merges to y=28) */}
              <path
                d={
                  isCleared
                    ? "M 0 28 C 160 28, 320 28, 640 28"
                    : "M 0 8 Q 60 2, 120 14 T 240 10 T 360 20 T 480 26 L 640 28"
                }
                fill="none"
                stroke="#4F5B60"
                strokeWidth="1.5"
                strokeOpacity={isCleared ? 0 : 0.75}
                style={{ transition: reducedMotion ? "none" : "all 1.6s cubic-bezier(0.22, 1, 0.36, 1)" }}
              />
              {/* Line 2: Hindi */}
              <path
                d={
                  isCleared
                    ? "M 0 28 C 160 28, 320 28, 640 28"
                    : "M 0 28 Q 70 38, 140 20 T 280 32 T 420 25 L 640 28"
                }
                fill="none"
                stroke="#17242D"
                strokeWidth="1.5"
                strokeOpacity={isCleared ? 0 : 0.75}
                style={{ transition: reducedMotion ? "none" : "all 1.6s cubic-bezier(0.22, 1, 0.36, 1)" }}
              />
              {/* Line 3: Kannada */}
              <path
                d={
                  isCleared
                    ? "M 0 28 C 160 28, 320 28, 640 28"
                    : "M 0 48 Q 80 40, 150 52 T 300 42 T 450 32 L 640 28"
                }
                fill="none"
                stroke="#855400"
                strokeWidth="1.5"
                strokeOpacity={isCleared ? 0 : 0.75}
                style={{ transition: reducedMotion ? "none" : "all 1.6s cubic-bezier(0.22, 1, 0.36, 1)" }}
              />
              {/* Merged clean teal Signal Line */}
              <path
                d="M 0 28 L 640 28"
                fill="none"
                stroke="#0E6668"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="640"
                strokeDashoffset={isCleared ? 0 : 420}
                style={{ transition: reducedMotion ? "none" : "stroke-dashoffset 1.4s cubic-bezier(0.22, 1, 0.36, 1)" }}
              />
            </svg>
          </div>

          <p className="font-mono text-xs uppercase tracking-widest text-[var(--line)] mb-3">
            Stop 00 · Signal Line · {PROFILE.location}
          </p>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl tracking-tight text-[var(--ink)] mb-4">
            {PROFILE.headline}
          </h1>

          {/* One-stroke teal underline */}
          <div
            className="h-1 bg-[var(--line)] rounded-full mb-5 transition-all duration-700"
            style={{ width: isCleared ? "120px" : "24px" }}
            aria-hidden="true"
          />

          <p className="text-xl sm:text-2xl text-[var(--ink)] font-medium mb-3 max-w-[46ch]">
            {PROFILE.subheadline}
          </p>

          <p className="font-mono text-xs sm:text-sm text-[var(--pencil)] mb-8">
            {PROFILE.rule}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#interchange"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--line)] text-[var(--card)] font-mono text-sm font-medium hover:opacity-95 transition-opacity"
            >
              See the work
            </a>
            <button
              type="button"
              onClick={() => setShowResumeModal(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--card)] text-[var(--ink)] border border-[var(--ink)]/25 font-mono text-sm font-medium hover:border-[var(--line)] transition-colors cursor-pointer"
            >
              Resume
            </button>
            <a
              href="#ticket-counter"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--platform)] text-[var(--ink)] border border-[var(--rule)] font-mono text-sm font-medium hover:border-[var(--line)] transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* Printable Timetable Resume Modal */}
      {showResumeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume Summary"
          className="fixed inset-0 z-50 bg-[var(--ink)]/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setShowResumeModal(false)}
        >
          <div
            className="station-card max-w-2xl w-full p-6 sm:p-8 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--rule)] pb-4 mb-4">
              <div>
                <p className="font-mono text-xs uppercase text-[var(--line)]">Timetable Summary</p>
                <h2 className="text-3xl mt-1">{PROFILE.name}</h2>
                <p className="text-sm text-[var(--pencil)] mt-1">
                  Third-year B.Tech CSE · Alliance University, Bengaluru · {PROFILE.email}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowResumeModal(false)}
                className="font-mono text-xs px-3 py-1.5 rounded border border-[var(--rule)] hover:border-[var(--ink)] cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <p>{PROFILE.aboutNotice}</p>
              <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-[var(--rule)]">
                <div>
                  <h3 className="text-lg mb-1">Current Roles</h3>
                  <ul className="space-y-1 text-[var(--pencil)]">
                    <li>Senior Backend Developer — STARDY AI (remote)</li>
                    <li>President — Hack Club, Alliance University</li>
                    <li>Student Builder Group Leader — AWS</li>
                    <li>Vice Chair — IEEE Student Branch</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg mb-1">Selected Proof</h3>
                  <ul className="space-y-1 text-[var(--pencil)]">
                    <li>35+ hackathons (2nd DevCampus 2026, 3rd Battle of Bytes 2026)</li>
                    <li>NPTEL Discrete Mathematics (100%, top 1%, Elite + Gold)</li>
                    <li>Co-hosted MLH Hack Days for 250+ students</li>
                  </ul>
                </div>
              </div>
              <div className="pt-4 border-t border-[var(--rule)] flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-full bg-[var(--ink)] text-[var(--card)] font-mono text-xs cursor-pointer"
                >
                  Print / Save PDF
                </button>
                <a
                  href="#service-record"
                  onClick={() => setShowResumeModal(false)}
                  className="px-4 py-2 rounded-full bg-[var(--platform)] text-[var(--ink)] font-mono text-xs"
                >
                  Full Service Record ↓
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

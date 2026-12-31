"use client";

import React from "react";
import Image from "next/image";
import { EDUCATION, PROFILE } from "@/data/signalLineData";
import { StationSign } from "@/components/signal/StationSign";

interface OriginStationProps {
  arrived: boolean;
  highlighted: boolean;
  highlightLabel?: string;
}

export function OriginStation({ arrived, highlighted, highlightLabel }: OriginStationProps) {
  return (
    <section id="origin" aria-labelledby="origin-heading" className="py-16 sm:py-20">
      <StationSign
        stop={1}
        title="Origin"
        subtitle="About and education"
        arrived={arrived}
        highlighted={highlighted}
        highlightLabel={highlightLabel}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Pinned station-master's notice */}
        <article className="lg:col-span-7 station-card p-6 sm:p-8 relative">
          <div
            aria-hidden="true"
            className="w-3.5 h-3.5 rounded-full bg-[var(--brass)] border-2 border-[var(--card)] shadow-sm absolute top-4 right-4"
            title="Pinned notice"
          />
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--pencil)] mb-4">
            Station-Master&apos;s Notice · Bengaluru
          </p>

          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 rounded overflow-hidden border border-[var(--rule)] bg-[var(--platform)]">
              <Image
                src={PROFILE.photo}
                alt={PROFILE.photoAlt}
                fill
                sizes="128px"
                className="object-cover"
              />
            </div>

            <div>
              <h2 id="origin-heading" className="text-3xl sm:text-4xl mb-3">
                The route so far
              </h2>
              <p className="text-base sm:text-[17px] leading-relaxed text-[var(--ink)]">
                {PROFILE.aboutNotice}
              </p>
            </div>
          </div>
        </article>

        {/* Education as three small stops */}
        <div className="lg:col-span-5 station-card p-6 sm:p-7">
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--pencil)] mb-4">
            Education Stops
          </p>
          <ol className="relative border-l-2 border-[var(--line)] pl-5 space-y-5">
            {EDUCATION.map((edu, idx) => (
              <li key={edu.degree} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] top-1.5 w-3 h-3 rounded-full border-2 border-[var(--card)]"
                  style={{
                    backgroundColor: idx === 0 ? "var(--clear)" : "var(--line)",
                  }}
                />
                <div className="font-mono text-xs text-[var(--pencil)]">{edu.period}</div>
                <h3 className="text-2xl mt-0.5">{edu.degree}</h3>
                <div className="text-sm font-medium text-[var(--line)]">{edu.institution}</div>
                <p className="text-sm text-[var(--pencil)] mt-1">{edu.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

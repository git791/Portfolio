"use client";

import React, { useState } from "react";
import { PROFILE } from "@/data/signalLineData";
import { StationSign } from "@/components/signal/StationSign";
import { soundEngine } from "@/lib/sound";

interface TicketCounterStationProps {
  arrived: boolean;
  highlighted: boolean;
  highlightLabel?: string;
}

export function TicketCounterStation({
  arrived,
  highlighted,
  highlightLabel,
}: TicketCounterStationProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          company: honeypot,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(
          data.error ||
            `Could not send right now. Please write directly to ${PROFILE.email}.`
        );
        return;
      }

      setStatus("sent");
      soundEngine.stampThud();
    } catch {
      setStatus("error");
      setErrorMsg(
        `Network error while sending. Please write directly to ${PROFILE.email}.`
      );
    }
  };

  return (
    <section
      id="ticket-counter"
      aria-labelledby="ticket-counter-heading"
      className="relative py-16 sm:py-24 overflow-hidden"
    >
      {/* Faint drifting leaf shadow on Ticket Counter only */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 280"
        className="pointer-events-none absolute -top-8 right-0 w-80 h-64 opacity-[0.06] leaf-shadow-drift"
      >
        <path
          d="M280 10 C220 40, 190 90, 160 140 C210 130, 260 100, 290 40 Z M160 140 C120 120, 80 135, 50 175 C100 185, 145 170, 160 140 Z M200 155 C195 200, 220 245, 265 265 C270 220, 245 175, 200 155 Z"
          fill="#17242D"
        />
      </svg>

      <StationSign
        stop={9}
        title="Ticket Counter"
        subtitle="Contact"
        arrived={arrived}
        highlighted={highlighted}
        highlightLabel={highlightLabel}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        {/* Ticket Form */}
        <div className="lg:col-span-7">
          <h2 id="ticket-counter-heading" className="text-3xl sm:text-4xl mb-2">
            Book a Journey
          </h2>
          <p className="text-sm sm:text-base text-[var(--pencil)] mb-6">
            {PROFILE.availability}
          </p>

          {status === "sent" ? (
            <div className="railway-ticket p-6 sm:p-8 border-2 border-[var(--clear)]">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-dashed border-[var(--rule)]">
                <div>
                  <div className="font-mono text-xs uppercase text-[var(--pencil)]">
                    Passenger Ticket · {name}
                  </div>
                  <div className="font-mono text-xs text-[var(--line)]">{email}</div>
                </div>
                <span className="animate-stamp-jolt font-mono text-xs font-bold uppercase px-3 py-1.5 rounded border-2 border-[var(--clear)] text-[var(--clear)]">
                  Approved for boarding
                </span>
              </div>

              <p className="text-sm text-[var(--ink)] mb-4">
                Your message has been dispatched to {PROFILE.name}.
              </p>

              <button
                type="button"
                onClick={() => {
                  setName("");
                  setEmail("");
                  setMessage("");
                  setStatus("idle");
                }}
                className="font-mono text-xs text-[var(--line)] hover:underline cursor-pointer"
              >
                Send another ticket →
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="railway-ticket p-6 sm:p-8 space-y-4">
              {/* Honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company-field">Company</label>
                <input
                  id="company-field"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase text-[var(--pencil)] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3 py-2 rounded border border-[var(--rule)] bg-[var(--paper)] text-sm text-[var(--ink)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase text-[var(--pencil)] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3 py-2 rounded border border-[var(--rule)] bg-[var(--paper)] text-sm text-[var(--ink)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase text-[var(--pencil)] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or question…"
                  className="w-full px-3 py-2 rounded border border-[var(--rule)] bg-[var(--paper)] text-sm text-[var(--ink)]"
                />
              </div>

              {status === "error" && (
                <div
                  role="alert"
                  className="p-3 rounded border border-[var(--stop)] bg-[var(--stop)]/10 text-xs font-mono text-[var(--stop)]"
                >
                  {errorMsg}
                </div>
              )}

              <div className="ticket-perforation pt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs text-[var(--pencil)]">
                  Direct: {PROFILE.email}
                </span>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="px-5 py-2.5 rounded-full bg-[var(--line)] text-[var(--card)] font-mono text-sm font-medium hover:opacity-95 disabled:opacity-60 cursor-pointer"
                >
                  {status === "sending" ? "Dispatching…" : "Book journey"}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Counter Desk Links */}
        <aside className="lg:col-span-5 station-card p-6 sm:p-7 space-y-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--pencil)] mb-2">
              Station Desk
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-mono text-sm text-[var(--line)] hover:underline break-all"
            >
              {PROFILE.email}
            </a>
          </div>

          <div className="border-t border-[var(--rule)] pt-4">
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--pencil)] mb-3">
              Dispatch Channels
            </p>
            <ul className="space-y-2.5">
              {PROFILE.socials.map((soc) => (
                <li key={soc.label} className="flex items-center justify-between text-sm">
                  <span className="font-medium">{soc.label}</span>
                  <a
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs text-[var(--line)] hover:underline"
                  >
                    {soc.handle} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* End of the line buffer stop footer */}
      <footer className="mt-20 pt-10 border-t-2 border-[var(--ink)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {/* Buffer stop glyph */}
          <svg viewBox="0 0 40 28" className="w-9 h-7" aria-hidden="true">
            <line x1="2" y1="22" x2="38" y2="22" stroke="#17242D" strokeWidth="3" />
            <line x1="12" y1="22" x2="20" y2="6" stroke="#17242D" strokeWidth="3" />
            <line x1="28" y1="22" x2="20" y2="6" stroke="#17242D" strokeWidth="3" />
            <rect x="14" y="4" width="12" height="5" fill="#A9321F" />
          </svg>
          <div>
            <div className="font-display text-xl uppercase tracking-wide">
              End of the Line
            </div>
            <div className="font-mono text-xs text-[var(--pencil)]">
              {PROFILE.name} · Bengaluru
            </div>
          </div>
        </div>

        <a
          href="#signal"
          className="px-4 py-2 rounded-full bg-[var(--ink)] text-[var(--card)] font-mono text-xs hover:opacity-90"
        >
          Back to origin ↑
        </a>
      </footer>
    </section>
  );
}

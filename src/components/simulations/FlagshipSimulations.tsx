"use client";

import React, { useState } from "react";
import { SimulationKey } from "@/data/signalLineData";
import { soundEngine } from "@/lib/sound";

function NeighbourNodeSim() {
  const items = [
    { name: "Fresh Bread", safe: true, reason: "Shelf-stable baked good, sealed" },
    { name: "Raw Meat", safe: false, reason: "High-risk pathogen / cold-chain rule" },
    { name: "Sealed Apples", safe: true, reason: "Whole produce, intact skin" },
    { name: "Open Dairy", safe: false, reason: "Unsealed perishable — rejected by code" },
  ];
  const [picked, setPicked] = useState<(typeof items)[0] | null>(null);
  const [stampKey, setStampKey] = useState(0);

  const handleOffer = (item: (typeof items)[0]) => {
    setPicked(item);
    setStampKey((k) => k + 1);
    if (item.safe) {
      soundEngine.stampThud();
    } else {
      soundEngine.ticketPunch();
    }
  };

  return (
    <div className="space-y-3">
      <p className="text-xs font-mono text-[var(--pencil)]">
        Offer an item to the deterministic food-safety gate:
      </p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <button
            key={item.name}
            type="button"
            onClick={() => handleOffer(item)}
            className="px-3 py-1.5 rounded border border-[var(--rule)] bg-[var(--paper)] hover:border-[var(--line)] font-mono text-xs cursor-pointer transition-colors"
          >
            {item.name}
          </button>
        ))}
      </div>

      {picked && (
        <div
          key={stampKey}
          className={`p-3 rounded border bg-[var(--card)] flex items-center justify-between gap-3 ${
            picked.safe ? "" : "animate-refuse-shake"
          }`}
          style={{
            borderColor: picked.safe ? "var(--clear)" : "var(--stop)",
          }}
        >
          <div>
            <div className="font-semibold text-sm">{picked.name}</div>
            <div className="text-xs text-[var(--pencil)]">{picked.reason}</div>
          </div>
          <span
            className="animate-stamp-jolt font-mono text-xs font-bold uppercase px-2.5 py-1 rounded border-2 shrink-0"
            style={{
              color: picked.safe ? "var(--clear)" : "var(--stop)",
              borderColor: picked.safe ? "var(--clear)" : "var(--stop)",
            }}
          >
            {picked.safe ? "Approved" : "Refused"}
          </span>
        </div>
      )}
    </div>
  );
}

function AccessAgentSim() {
  const [slider, setSlider] = useState(20);
  const fixed = slider >= 75;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor="access-slider" className="font-mono text-xs text-[var(--pencil)]">
          Drag from broken page to fixed page:
        </label>
        <span
          className="font-mono text-xs font-semibold"
          style={{ color: fixed ? "var(--clear)" : "var(--stop)" }}
        >
          {fixed ? "0 violations · PR Ready" : "3 WCAG violations · Blocked"}
        </span>
      </div>

      <input
        id="access-slider"
        type="range"
        min={0}
        max={100}
        value={slider}
        onChange={(e) => setSlider(Number(e.target.value))}
        className="w-full accent-[var(--line)] cursor-pointer"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded border border-[var(--rule)] bg-[var(--paper)] space-y-2">
          <div className="font-mono text-[11px] uppercase text-[var(--pencil)]">Rendered Preview</div>
          <button
            type="button"
            className="px-3 py-1.5 rounded text-xs font-medium transition-colors"
            style={{
              backgroundColor: fixed ? "#0E6668" : "#D4CFC2",
              color: fixed ? "#FBF9F3" : "#A29E94",
            }}
          >
            {fixed ? "Submit Form" : "Click"}
          </button>
          <div className="font-mono text-[11px] text-[var(--pencil)]">
            {fixed ? 'img alt="Station map"' : "img alt=(missing)"}
          </div>
        </div>

        <div className="p-3 rounded border border-[var(--rule)] bg-[var(--card)] space-y-1 font-mono text-[11px]">
          <div className="uppercase text-[var(--pencil)]">axe-core Gate</div>
          <div style={{ color: fixed ? "var(--clear)" : "var(--stop)" }}>
            Contrast: {fixed ? "5.8:1 PASS" : "1.8:1 FAIL"}
          </div>
          <div style={{ color: fixed ? "var(--clear)" : "var(--stop)" }}>
            Image alt: {fixed ? "PASS" : "FAIL"}
          </div>
          <div style={{ color: fixed ? "var(--clear)" : "var(--stop)" }}>
            PR Status: {fixed ? "Opened" : "Blocked"}
          </div>
        </div>
      </div>
    </div>
  );
}

function KaanKholSim() {
  const [step, setStep] = useState<"idle" | "listening" | "voted">("idle");

  const runSim = () => {
    setStep("listening");
    soundEngine.paperFlick();
    window.setTimeout(() => {
      setStep("voted");
      soundEngine.stampThud();
    }, 650);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-[var(--pencil)]">
          0 dB crowd noise · 3-language announcement pass
        </span>
        <button
          type="button"
          onClick={runSim}
          className="px-3 py-1.5 rounded bg-[var(--line)] text-[var(--card)] font-mono text-xs cursor-pointer"
        >
          {step === "listening" ? "Decoding…" : "Play & Vote"}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <div className="p-2.5 rounded border border-[var(--rule)] bg-[var(--paper)]">
          <div className="font-mono text-[10px] text-[var(--pencil)]">English</div>
          <div className="mt-1 font-mono">
            {step === "idle" ? "— waiting —" : "Train 1262_ · Plat 4"}
          </div>
        </div>
        <div className="p-2.5 rounded border border-[var(--rule)] bg-[var(--paper)]">
          <div className="font-mono text-[10px] text-[var(--pencil)]" style={{ fontFamily: "var(--font-devanagari)" }}>
            हिन्दी
          </div>
          <div className="mt-1 font-mono">
            {step === "idle" ? "— waiting —" : "गाड़ी 12628 · प्लैटफ़ॉर्म 4"}
          </div>
        </div>
        <div className="p-2.5 rounded border border-[var(--rule)] bg-[var(--paper)]">
          <div className="font-mono text-[10px] text-[var(--pencil)]" style={{ fontFamily: "var(--font-kannada)" }}>
            ಕನ್ನಡ
          </div>
          <div className="mt-1 font-mono">
            {step === "idle" ? "— waiting —" : "ರೈಲು 12628 · ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ _"}
          </div>
        </div>
      </div>

      {step === "voted" && (
        <div className="p-2.5 rounded border border-[var(--clear)] bg-[var(--card)] flex items-center justify-between font-mono text-xs">
          <span>Majority + Timetable Check:</span>
          <span className="font-bold text-[var(--clear)]">Train 12628 · Platform 04</span>
        </div>
      )}
    </div>
  );
}

function OrdivantaSim() {
  const [absent, setAbsent] = useState(false);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-[var(--pencil)]">
          Click Morning Line A to toggle worker absence:
        </span>
        <button
          type="button"
          onClick={() => {
            setAbsent((prev) => !prev);
            soundEngine.ticketPunch();
          }}
          className="px-3 py-1.5 rounded border border-[var(--rule)] bg-[var(--paper)] hover:border-[var(--line)] font-mono text-xs cursor-pointer"
        >
          {absent ? "Restore A. Rao" : "Mark A. Rao Absent"}
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 font-mono text-xs">
        <div className="p-2 rounded border border-[var(--rule)] bg-[var(--card)]">
          <div className="text-[10px] text-[var(--pencil)]">Morning · Line A</div>
          <div
            className="mt-1 font-semibold"
            style={{ color: absent ? "var(--clear)" : "var(--ink)" }}
          >
            {absent ? "K. Nair (Repaired)" : "A. Rao"}
          </div>
        </div>
        <div className="p-2 rounded border border-[var(--rule)] bg-[var(--card)]">
          <div className="text-[10px] text-[var(--pencil)]">Morning · Line B</div>
          <div className="mt-1 font-semibold">S. Verma</div>
        </div>
        <div className="p-2 rounded border border-[var(--rule)] bg-[var(--card)]">
          <div className="text-[10px] text-[var(--pencil)]">Reserve Pool</div>
          <div className="mt-1 text-[var(--pencil)]">
            {absent ? "A. Rao (Absent)" : "K. Nair (Rested)"}
          </div>
        </div>
      </div>

      <div className="font-mono text-[11px] text-[var(--clear)]">
        {absent
          ? "HiGHS repair: 1 slot updated, 0 rest-hour violations."
          : "Roster valid: all lines staffed with certified operators."}
      </div>
    </div>
  );
}

function TalentDNASim() {
  const candidates = [
    {
      name: "Candidate A (Backend)",
      scores: [
        { axis: "Systems", val: 92, why: "Built distributed job queue in Python/Redis" },
        { axis: "Agents", val: 84, why: "LangGraph tool-use with retry guards" },
        { axis: "Verification", val: 89, why: "94% unit & contract test coverage" },
        { axis: "Scale", val: 78, why: "Handled 10k req/min benchmark" },
        { axis: "Clarity", val: 86, why: "Concise architecture writeups" },
      ],
    },
    {
      name: "Candidate B (ML Infra)",
      scores: [
        { axis: "Systems", val: 81, why: "FastAPI inference microservices" },
        { axis: "Agents", val: 90, why: "Multi-step RAG evaluation harness" },
        { axis: "Verification", val: 85, why: "Deterministic schema validation" },
        { axis: "Scale", val: 88, why: "FAISS index over 150k vectors" },
        { axis: "Clarity", val: 80, why: "Documented latency tradeoffs" },
      ],
    },
  ];
  const [idx, setIdx] = useState(0);
  const current = candidates[idx];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {candidates.map((c, i) => (
          <button
            key={c.name}
            type="button"
            onClick={() => setIdx(i)}
            className={`px-3 py-1 rounded font-mono text-xs border cursor-pointer ${
              idx === i
                ? "bg-[var(--ink)] text-[var(--card)] border-[var(--ink)]"
                : "bg-[var(--paper)] text-[var(--ink)] border-[var(--rule)]"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {current.scores.map((s) => (
          <div key={s.axis} className="text-xs">
            <div className="flex justify-between font-mono">
              <span>{s.axis}</span>
              <span className="font-semibold text-[var(--jacaranda)]">{s.val}/100</span>
            </div>
            <div className="text-[11px] text-[var(--pencil)]">{s.why}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VaneLoopSim() {
  const [cycle, setCycle] = useState(90);
  const remaining = Math.max(8, Math.round(240 - cycle * 0.92));
  const spread = Math.max(6, Math.round(28 - cycle * 0.08));
  const low = Math.max(1, remaining - spread);
  const high = remaining + spread;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between font-mono text-xs">
        <label htmlFor="vaneloop-cycle" className="text-[var(--pencil)]">
          Engine cycle: {cycle} / 250
        </label>
        <span className="font-semibold text-[var(--line)]">
          RUL: {remaining} cycles (±{spread})
        </span>
      </div>

      <input
        id="vaneloop-cycle"
        type="range"
        min={0}
        max={240}
        value={cycle}
        onChange={(e) => setCycle(Number(e.target.value))}
        className="w-full accent-[var(--line)] cursor-pointer"
      />

      <div className="p-3 rounded border border-[var(--rule)] bg-[var(--paper)] font-mono text-xs flex items-center justify-between">
        <span>90% Uncertainty Interval:</span>
        <span className="font-semibold">
          [{low}, {high}] cycles
        </span>
      </div>
    </div>
  );
}

export function FlagshipSimulation({ id }: { id: SimulationKey }) {
  switch (id) {
    case "neighbournode":
      return <NeighbourNodeSim />;
    case "access-agent":
      return <AccessAgentSim />;
    case "kaankhol":
      return <KaanKholSim />;
    case "ordivanta":
      return <OrdivantaSim />;
    case "talentdna":
      return <TalentDNASim />;
    case "vaneloop":
      return <VaneLoopSim />;
  }
}

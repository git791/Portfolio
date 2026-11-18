"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  const [cursorLabel, setCursorLabel] = useState<string>("");
  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    // Check initial prefers-reduced-motion
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;
    setIsReducedMotion(prefersReducedMotion);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      setIsReducedMotion(prefersReducedMotion);
      if (prefersReducedMotion && canvasRef.current) {
        const ctx = canvasRef.current.getContext("2d");
        ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    };
    motionQuery.addEventListener("change", handleMotionChange);

    const ring = ringRef.current;
    const dot = dotRef.current;
    const canvas = canvasRef.current;
    if (!ring || !dot || !canvas) return;

    const ctx = canvas.getContext("2d");

    // Resize canvas to full window
    const resizeCanvas = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });

    // Tracking state
    let isDrawn = false;
    let lastX = 0;
    let lastY = 0;
    let animFrame: number | null = null;
    let isIdle = true;
    let idleTimeout: NodeJS.Timeout | null = null;

    // GSAP quickTo setters for ~0.2s smooth following
    let xQuickToRing: ((val: number) => void) | null = null;
    let yQuickToRing: ((val: number) => void) | null = null;
    let xQuickToDot: ((val: number) => void) | null = null;
    let yQuickToDot: ((val: number) => void) | null = null;

    try {
      xQuickToRing = gsap.quickTo(ring, "x", { duration: 0.2, ease: "power2.out" });
      yQuickToRing = gsap.quickTo(ring, "y", { duration: 0.2, ease: "power2.out" });
      xQuickToDot = gsap.quickTo(dot, "x", { duration: 0.05, ease: "none" });
      yQuickToDot = gsap.quickTo(dot, "y", { duration: 0.05, ease: "none" });
    } catch {
      document.documentElement.classList.remove("has-custom-cursor");
    }

    // Dotted trail storage (max 6 segments connecting up to 7 points)
    const trail: { x: number; y: number; alpha: number }[] = [];

    const renderTrail = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (trail.length > 1) {
        ctx.lineWidth = 1.5;
        ctx.setLineDash([3, 5]);

        for (let i = 0; i < trail.length - 1; i++) {
          const p1 = trail[i];
          const p2 = trail[i + 1];
          ctx.beginPath();
          ctx.strokeStyle = `rgba(242, 239, 230, ${Math.max(0, Math.min(1, p1.alpha))})`;
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }

      // Fade out trail points
      for (let i = 0; i < trail.length; i++) {
        trail[i].alpha *= 0.82;
      }
      while (trail.length > 0 && trail[0].alpha < 0.05) {
        trail.shift();
      }

      if (trail.length > 0 && !isIdle) {
        animFrame = requestAnimationFrame(renderTrail);
      } else if (isIdle) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    const disableCustomCursor = () => {
      isDrawn = false;
      document.documentElement.classList.remove("has-custom-cursor");
      if (ring) ring.style.opacity = "0";
      if (dot) dot.style.opacity = "0";
      trail.length = 0;
      if (animFrame) cancelAnimationFrame(animFrame);
      if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    const handlePointerMove = (e: PointerEvent) => {
      // If a touch pointer is used, immediately switch off custom cursor
      if (e.pointerType === "touch") {
        disableCustomCursor();
        return;
      }

      // Check if mouse/pen or fine pointer
      const isMouse = e.pointerType === "mouse" || e.pointerType === "pen";
      const hasFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

      if (!isMouse && !hasFine) {
        disableCustomCursor();
        return;
      }

      const { clientX: x, clientY: y } = e;

      // The native cursor stays visible until the first pointermove and until custom cursor is actually drawn
      if (!isDrawn) {
        isDrawn = true;
        gsap.set(ring, { x, y });
        gsap.set(dot, { x, y });
        ring.style.opacity = "1";
        dot.style.opacity = "1";
        document.documentElement.classList.add("has-custom-cursor");
        lastX = x;
        lastY = y;
        return;
      }

      // Under reduced motion: ring follows pointer instantly with no easing and no trail
      if (prefersReducedMotion) {
        gsap.set(ring, { x, y });
        gsap.set(dot, { x, y });
      } else {
        // Standard motion: smooth follow with quickTo (~0.2s)
        xQuickToRing?.(x);
        yQuickToRing?.(y);
        xQuickToDot?.(x);
        yQuickToDot?.(y);

        // Fast movement leaves short fading dotted trail (max 6 segments)
        const dx = x - lastX;
        const dy = y - lastY;
        const dist = Math.hypot(dx, dy);

        if (dist > 8) {
          trail.push({ x, y, alpha: 0.8 });
          if (trail.length > 7) {
            trail.shift();
          }
        }

        isIdle = false;
        if (animFrame) cancelAnimationFrame(animFrame);
        animFrame = requestAnimationFrame(renderTrail);

        if (idleTimeout) clearTimeout(idleTimeout);
        idleTimeout = setTimeout(() => {
          isIdle = true;
          trail.length = 0;
          if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
        }, 120);
      }

      lastX = x;
      lastY = y;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        disableCustomCursor();
      }
    };

    const handlePointerLeave = () => {
      if (ring) ring.style.opacity = "0";
      if (dot) dot.style.opacity = "0";
      isDrawn = false;
      document.documentElement.classList.remove("has-custom-cursor");
    };

    const handlePointerEnter = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        disableCustomCursor();
        return;
      }
      if (ring) ring.style.opacity = "1";
      if (dot) dot.style.opacity = "1";
      isDrawn = true;
      document.documentElement.classList.add("has-custom-cursor");
    };

    // Delegated pointerover for [data-cursor]
    const handlePointerOver = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]") as HTMLElement | null;
      if (target) {
        const label = target.getAttribute("data-cursor") || "";
        setCursorLabel(label.toUpperCase());
      } else {
        setCursorLabel("");
      }
    };

    const handlePointerOut = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]") as HTMLElement | null;
      const related = (e.relatedTarget as HTMLElement | null)?.closest("[data-cursor]") as HTMLElement | null;
      if (target && !related) {
        setCursorLabel("");
      }
    };

    // If an unhandled error occurs, restore native cursor immediately
    const handleError = () => {
      disableCustomCursor();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    document.addEventListener("pointerenter", handlePointerEnter, { passive: true });
    document.addEventListener("pointerover", handlePointerOver, { passive: true });
    document.addEventListener("pointerout", handlePointerOut, { passive: true });
    window.addEventListener("error", handleError);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("pointerenter", handlePointerEnter);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerout", handlePointerOut);
      window.removeEventListener("error", handleError);
      motionQuery.removeEventListener("change", handleMotionChange);
      if (animFrame) cancelAnimationFrame(animFrame);
      if (idleTimeout) clearTimeout(idleTimeout);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden mix-blend-difference"
    >
      {/* 2D Canvas for dotted trail */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* 22px Tracking-marker style ring */}
      <div
        ref={ringRef}
        style={{ opacity: 0 }}
        className={`absolute top-0 left-0 -ml-[11px] -mt-[11px] h-[22px] w-[22px] rounded-full border-[1.5px] border-[var(--chalk,#F2EFE6)] flex items-center will-change-transform ${
          isReducedMotion ? "" : "transition-opacity duration-150"
        }`}
      >
        {cursorLabel && (
          <span
            ref={labelRef}
            className={`absolute left-[28px] whitespace-nowrap font-mono text-[10px] font-bold tracking-[0.08em] uppercase text-[var(--chalk,#F2EFE6)] bg-[var(--night,#0B0D0C)] px-1.5 py-0.5 border border-[var(--chalk,#F2EFE6)] ${
              isReducedMotion ? "" : "transition-all duration-150"
            }`}
          >
            {cursorLabel}
          </span>
        )}
      </div>

      {/* 4px Centre dot */}
      <div
        ref={dotRef}
        style={{ opacity: 0 }}
        className={`absolute top-0 left-0 -ml-[2px] -mt-[2px] h-[4px] w-[4px] rounded-full bg-[var(--chalk,#F2EFE6)] will-change-transform ${
          isReducedMotion ? "" : "transition-opacity duration-150"
        }`}
      />
    </div>
  );
}

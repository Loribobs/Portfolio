"use client";

import { useEffect, useRef } from "react";

/**
 * Custom cursor: a single filled circle that trails the pointer slightly.
 * - While the mouse moves, rings ripple out from behind it and fade away.
 * - It grows over links and buttons.
 * - Over anything marked data-cursor="locked" (projects without a page yet) it shows a padlock.
 * - Over anything marked data-cursor="next" (the Next project block) it becomes a filled circle reading "Next".
 * - Uses mix-blend-mode: difference, so it shows up as white on dark areas and dark on light areas.
 * - Only on devices with a mouse/trackpad; touch screens keep their normal behaviour.
 */
export default function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const ripplesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const ring = ringRef.current, ripples = ripplesRef.current;
    if (!ring || !ripples) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const LAG = reduce ? 1 : 0.22; // 1 = no trailing
    const RIPPLE_GAP = 46; // px the pointer travels between ripples
    const MAX_RIPPLES = 10;

    document.documentElement.classList.add("has-cursor");
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    let lastX = -1000, lastY = -1000, special = false;

    const loop = () => {
      rx += (x - rx) * LAG;
      ry += (y - ry) * LAG;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      if (Math.abs(x - rx) > 0.1 || Math.abs(y - ry) > 0.1) raf = requestAnimationFrame(loop);
      else raf = 0;
    };

    const ripple = () => {
      if (reduce || special || ripples.childElementCount >= MAX_RIPPLES) return;
      const r = document.createElement("span");
      r.className = "cursor-ripple";
      r.style.left = `${rx}px`;
      r.style.top = `${ry}px`;
      r.addEventListener("animationend", () => r.remove(), { once: true });
      ripples.appendChild(r);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      document.documentElement.classList.add("cursor-visible");
      if (Math.hypot(x - lastX, y - lastY) > RIPPLE_GAP) {
        lastX = x;
        lastY = y;
        ripple();
      }
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onOver = (e: Event) => {
      const t = e.target as Element | null;
      const locked = !!t?.closest("[data-cursor='locked']");
      const next = !!t?.closest("[data-cursor='next']");
      special = locked || next;
      ring.classList.toggle("is-locked", locked);
      ring.classList.toggle("is-next", next);
      ring.classList.toggle("is-hover", !special && !!t?.closest("a, button, [role='button'], input, textarea, select, label"));
    };
    const onLeave = () => document.documentElement.classList.remove("cursor-visible");
    const onDown = () => ring.classList.add("is-down");
    const onUp = () => ring.classList.remove("is-down");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.classList.remove("has-cursor", "cursor-visible");
    };
  }, []);

  return (
    <>
      <div className="cursor-ripples" ref={ripplesRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true">
        <svg className="cursor-lock" viewBox="0 0 24 24" width="24" height="24">
          <rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="16" r="1.4" fill="currentColor" />
        </svg>
        <span className="cursor-next">Next</span>
      </div>
    </>
  );
}

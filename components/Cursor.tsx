"use client";

import { useEffect, useRef } from "react";

const TRAIL = [20, 16, 14, 12, 10, 9, 8, 7, 6, 5]; // circle sizes, head first (px)

/**
 * Custom cursor: a liquid blob.
 * - A chain of circles follows the pointer, each chasing the one before it. An SVG "goo"
 *   filter melts them together, so at rest it's one round circle and when you move it
 *   stretches into a drop with little beads breaking off the tail.
 * - The head also squashes and stretches in the direction of travel.
 * - It grows over links and buttons.
 * - Over data-cursor="locked" (projects without a page yet) it becomes a padlock;
 *   over data-cursor="next" (the Next project block) a filled circle reading "Next";
 *   over data-cursor="drag" (the showcase carousel) an accent circle reading "Drag".
 * - mix-blend-mode: difference keeps it visible on light and dark areas.
 * - Only on devices with a mouse/trackpad; touch screens keep their normal behaviour.
 */
export default function Cursor() {
  const labelRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const ring = ringRef.current;
    const dots = dotRefs.current.filter(Boolean) as HTMLSpanElement[];
    if (!ring || !dots.length) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const HEAD = reduce ? 1 : 0.32; // how quickly the head catches the pointer
    const FOLLOW = reduce ? 1 : 0.42; // how quickly each tail circle catches the one in front

    document.documentElement.classList.add("has-cursor");
    let x = -100, y = -100, raf = 0, hover = false;
    const pts = dots.map(() => ({ x: -100, y: -100 }));

    const loop = () => {
      let moving = false;
      pts.forEach((p, i) => {
        const tx = i === 0 ? x : pts[i - 1].x;
        const ty = i === 0 ? y : pts[i - 1].y;
        const k = i === 0 ? HEAD : FOLLOW;
        p.x += (tx - p.x) * k;
        p.y += (ty - p.y) * k;
        if (Math.abs(tx - p.x) > 0.1 || Math.abs(ty - p.y) > 0.1) moving = true;
      });

      // head: stretch along the direction it's travelling
      const h = pts[0];
      const vx = x - h.x, vy = y - h.y;
      const speed = Math.min(Math.hypot(vx, vy) / 60, 0.6);
      const angle = Math.atan2(vy, vx);
      const grow = hover ? 2.4 : 1;
      dots.forEach((d, i) => {
        const p = pts[i];
        d.style.transform =
          i === 0
            ? `translate3d(${p.x}px, ${p.y}px, 0) rotate(${angle}rad) scale(${grow * (1 + speed)}, ${grow * (1 - speed * 0.45)})`
            : `translate3d(${p.x}px, ${p.y}px, 0)`;
      });
      ring.style.transform = `translate3d(${h.x}px, ${h.y}px, 0)`;

      raf = moving ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      document.documentElement.classList.add("cursor-visible");
      kick();
    };
    const onOver = (e: Event) => {
      const t = e.target as Element | null;
      const locked = !!t?.closest("[data-cursor='locked']");
      const next = !!t?.closest("[data-cursor='next']");
      const drag = !next && !!t?.closest("[data-cursor='drag']");
      const special = locked || next || drag;
      hover = !special && !!t?.closest("a, button, [role='button'], input, textarea, select, label");
      ring.classList.toggle("is-locked", locked);
      ring.classList.toggle("is-next", next || drag);
      ring.classList.toggle("is-drag", drag);
      if (labelRef.current) labelRef.current.textContent = drag ? "Drag" : "Next";
      document.documentElement.classList.toggle("cursor-special", special);
      kick();
    };
    const onLeave = () => document.documentElement.classList.remove("cursor-visible");
    const onDown = () => document.documentElement.classList.add("cursor-down");
    const onUp = () => document.documentElement.classList.remove("cursor-down");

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
      document.documentElement.classList.remove("has-cursor", "cursor-visible", "cursor-special", "cursor-down");
    };
  }, []);

  return (
    <>
      {/* blur + sharpen alpha = circles that melt into each other */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id="cursor-goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" />
        </filter>
      </svg>
      <div className="cursor-goo" aria-hidden="true">
        <div className="cursor-goo-inner">
          {TRAIL.map((size, i) => (
            <span
              key={i}
              className={`cursor-blob${i === 0 ? " is-head" : ""}`}
              style={{ width: size, height: size, margin: `${-size / 2}px 0 0 ${-size / 2}px` }}
              ref={(el) => { dotRefs.current[i] = el; }}
            />
          ))}
        </div>
      </div>
      <div className="cursor-ring" ref={ringRef} aria-hidden="true">
        <svg className="cursor-lock" viewBox="0 0 24 24" width="24" height="24">
          <rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="16" r="1.4" fill="currentColor" />
        </svg>
        <span className="cursor-next" ref={labelRef}>Next</span>
      </div>
    </>
  );
}

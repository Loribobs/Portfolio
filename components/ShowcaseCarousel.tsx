"use client";

import { useEffect, useRef, useState } from "react";
import { showcase, type ShowcaseItem } from "@/lib/content";

/**
 * Motion & UI showcase: an endless, draggable carousel bent around a shallow arc.
 *
 * - Drag, swipe, trackpad-scroll sideways, use the arrow keys or the buttons.
 * - Movement is eased (frame-rate independent) and lets go with momentum, then
 *   settles on the nearest card.
 * - Cards turn and sink back the further they are from the centre; the picture
 *   inside each card drifts the other way (parallax), and fast drags skew them slightly.
 * - Reduced motion: no skew or parallax, and it settles faster.
 */

const pad = (n: number) => String(n).padStart(2, "0");

export default function ShowcaseCarousel({ items = showcase }: { items?: ShowcaseItem[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const api = useRef<{ go: (step: number) => void; to: (i: number) => void }>({ go: () => {}, to: () => {} });
  const [active, setActive] = useState(0);
  const n = items.length;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // positions are measured in "cards": 1 = one card step
    let target = 0, current = 0, vel = 0, last = performance.now(), raf = 0, idle = 0;
    let dragging = false, startX = 0, startTarget = 0, lastX = 0, lastT = 0, dragVel = 0, moved = 0;
    let step = 1; // px per card, measured
    let shown = -1;

    const measure = () => {
      const first = cardRefs.current[0];
      const w = first?.offsetWidth || 320;
      step = w * (window.innerWidth < 810 ? 0.92 : 0.86);
    };

    const wrap = (v: number) => ((v % n) + n) % n;

    const render = (now: number) => {
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      const k = 1 - Math.exp(-dt * (reduce ? 18 : dragging ? 22 : 7));
      const prev = current;
      current += (target - current) * k;
      vel = (current - prev) / Math.max(dt, 1 / 240); // cards per second

      const skew = reduce ? 0 : Math.max(-8, Math.min(8, -vel * 2.2));
      for (let i = 0; i < n; i++) {
        const card = cardRefs.current[i], inner = innerRefs.current[i];
        if (!card) continue;
        // signed distance from the centre, wrapped so the loop has no seam
        let d = i - current;
        d = d - Math.round(d / n) * n;
        const a = Math.abs(d);
        const x = d * step;
        const z = -Math.pow(a, 1.35) * 140;
        const ry = Math.max(-60, Math.min(60, d * 16)); // outer edges turn away, like a drum
        const s = 1 - Math.min(a, 3) * 0.04;
        card.style.transform = `translate3d(${x}px,0,${z}px) rotateY(${ry}deg) skewX(${skew}deg) scale(${s})`;
        card.style.opacity = String(Math.max(0, 1 - Math.max(0, a - 2.6) * 0.8));
        card.style.zIndex = String(100 - Math.round(a * 10));
        card.dataset.side = a < 0.5 ? "center" : "";
        if (inner && !reduce) inner.style.transform = `translate3d(${d * -9}%,0,0) scale(1.22)`;
      }

      const nearest = wrap(Math.round(current));
      if (nearest !== shown) {
        shown = nearest;
        setActive(nearest);
      }

      // stop the loop once everything has settled
      if (!dragging && Math.abs(target - current) < 0.0005) {
        current = target;
        idle++;
        if (idle > 2) { raf = 0; return; }
      } else idle = 0;
      raf = requestAnimationFrame(render);
    };
    const kick = () => {
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(render); }
    };

    const settle = (fling: number) => {
      // momentum: carry on in the drag direction, then land on a whole card
      target = Math.round(target + fling);
      kick();
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      dragging = true;
      moved = 0;
      startX = lastX = e.clientX;
      lastT = performance.now();
      startTarget = target;
      dragVel = 0;
      stage.setPointerCapture(e.pointerId);
      stage.classList.add("is-dragging");
      kick();
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      target = startTarget - dx / step;
      const dtm = Math.max(1, now - lastT);
      dragVel = 0.8 * dragVel + 0.2 * (-(e.clientX - lastX) / step / dtm) * 1000;
      lastX = e.clientX;
      lastT = now;
      kick();
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove("is-dragging");
      try { stage.releasePointerCapture(e.pointerId); } catch {}
      settle(Math.max(-4, Math.min(4, dragVel * 0.22)));
    };
    // a click (not a drag) on a side card brings it to the centre
    const onClick = (e: MouseEvent) => {
      if (moved > 6) { e.preventDefault(); e.stopPropagation(); return; }
      const card = (e.target as Element).closest<HTMLElement>("[data-index]");
      if (!card || card.dataset.side === "center") return;
      to(Number(card.dataset.index));
    };

    let wheelTimer = 0;
    const onWheel = (e: WheelEvent) => {
      const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (!dx) return; // leave normal vertical scrolling alone
      e.preventDefault();
      target += dx / step;
      kick();
      window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => settle(0), 140);
    };

    const go = (s: number) => { target = Math.round(target) + s; kick(); };
    const to = (i: number) => {
      const cur = wrap(Math.round(target));
      let diff = i - cur;
      diff -= Math.round(diff / n) * n; // shortest way round
      target = Math.round(target) + diff;
      kick();
    };
    api.current = { go, to };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    };

    measure();
    kick();
    const onResize = () => { measure(); kick(); };
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    stage.addEventListener("click", onClick, true);
    stage.addEventListener("wheel", onWheel, { passive: false });
    stage.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(wheelTimer);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("click", onClick, true);
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [n]);

  const current = items[active];

  return (
    <div className="sc">
      <div
        className="sc-stage"
        ref={stageRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="UI and motion work"
        data-cursor="drag"
      >
        {items.map((it, i) => (
          <div
            key={i}
            className="sc-card"
            data-index={i}
            ref={(el) => { cardRefs.current[i] = el; }}
            aria-hidden={i !== active}
            style={{ "--h": `${(i * 37) % 360}` } as React.CSSProperties}
          >
            <div className="sc-media">
              <div className="sc-inner" ref={(el) => { innerRefs.current[i] = el; }}>
                {it.src && /\.(mp4|webm)$/i.test(it.src) ? (
                  <video src={it.src} poster={it.poster} muted loop autoPlay playsInline />
                ) : it.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={it.src} alt={it.title} draggable={false} />
                ) : (
                  <div className="sc-ph">
                    <span className="sc-ph-n">{pad(i + 1)}</span>
                    <span className="sc-ph-l">[ Placeholder — {it.title} ]</span>
                  </div>
                )}
              </div>
            </div>
            <div className="sc-tag">{it.tag}</div>
          </div>
        ))}
      </div>

      <div className="sc-bar wrap">
        <div className="sc-caption" aria-live="polite">
          <span className="sc-count">
            {pad(active + 1)} <span>/ {pad(items.length)}</span>
          </span>
          <span className="sc-title" key={active}>{current?.title}</span>
        </div>
        <p className="sc-hint mono-label">Drag, swipe or use ← →</p>
        <div className="sc-nav">
          <button type="button" className="sc-btn" aria-label="Previous" onClick={() => api.current.go(-1)}>
            ←
          </button>
          <button type="button" className="sc-btn" aria-label="Next" onClick={() => api.current.go(1)}>
            →
          </button>
        </div>
      </div>
    </div>
  );
}

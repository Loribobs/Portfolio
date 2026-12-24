"use client";

import { useEffect, useRef, useState } from "react";
import { showcase, type ShowcaseItem } from "@/lib/content";

/**
 * Motion & UI showcase: an endless, draggable carousel bent around a shallow arc.
 *
 * - It drifts along by itself, slows right down while you hover it, and pauses off screen.
 * - Drag, swipe, trackpad-scroll sideways or use the arrow keys.
 * - Movement is eased (frame-rate independent) and lets go with momentum, then
 *   settles on the nearest card.
 * - Cards turn and sink back the further they are from the centre; the picture
 *   inside each card drifts the other way (parallax), and fast drags skew them slightly.
 * - Reduced motion: no skew or parallax, and it settles faster.
 */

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
    // auto-drift, in cards per second (eased between full speed and hover speed)
    const AUTO = 0.16, AUTO_HOVER = 0.03;
    let speed = reduce ? 0 : AUTO, speedTarget = speed, onScreen = true;

    // one step = card width + the 32px gap between cards
    const measure = () => {
      const first = cardRefs.current[0];
      const gap = parseFloat(getComputedStyle(stage).getPropertyValue("--sc-gap")) || 24;
      step = (first?.offsetWidth || 304) + gap;
    };

    const wrap = (v: number) => ((v % n) + n) % n;

    const render = (now: number) => {
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      speed += (speedTarget - speed) * (1 - Math.exp(-dt * 3));
      if (!dragging && !reduce && onScreen) target += speed * dt;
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
        const z = -Math.pow(a, 1.2) * 40;
        const ry = Math.max(-30, Math.min(30, d * 5)); // outer cards turn away slightly, like a drum
        const s = 1;
        card.style.transform = `translate3d(${x}px,0,${z}px) rotateY(${ry}deg) skewX(${skew}deg) scale(${s})`;
                card.style.zIndex = String(100 - Math.round(a * 10));
        card.dataset.side = a < 0.5 ? "center" : "";
        if (inner && !reduce && !items[i].full) inner.style.transform = `translate3d(${d * -9}%,0,0) scale(1.22)`;
      }

      const nearest = wrap(Math.round(current));
      if (nearest !== shown) {
        shown = nearest;
        setActive(nearest);
      }

      // stop the loop once everything has settled
      const drifting = !reduce && onScreen;
      if (!dragging && !drifting && Math.abs(target - current) < 0.0005) {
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

    // slow down under the pointer, pause while off screen
    const onEnter = () => { speedTarget = reduce ? 0 : AUTO_HOVER; };
    const onLeaveStage = () => { speedTarget = reduce ? 0 : AUTO; };
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) kick(); });
    io.observe(stage);
    stage.addEventListener("pointerenter", onEnter);
    stage.addEventListener("pointerleave", onLeaveStage);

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
      io.disconnect();
      stage.removeEventListener("pointerenter", onEnter);
      stage.removeEventListener("pointerleave", onLeaveStage);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("click", onClick, true);
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [n, items]);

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
          >
            <div className="sc-media">
              <div className={it.full ? "sc-inner is-full" : "sc-inner"} ref={(el) => { innerRefs.current[i] = el; }}>
                {it.src && /\.(mp4|webm)$/i.test(it.src) ? (
                  <video src={it.src} poster={it.poster} muted loop autoPlay playsInline />
                ) : it.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={it.src} alt={it.title} draggable={false} />
                ) : (
                  <div className="sc-ph" role="img" aria-label={`Placeholder: ${it.title}`} />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

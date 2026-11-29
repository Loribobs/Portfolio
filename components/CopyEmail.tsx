"use client";

import { useEffect, useRef, useState } from "react";
import { email } from "@/lib/content";

/**
 * "Copy Email" button: copies the address to the clipboard and briefly shows "Copied".
 * If the clipboard isn't available (old browser, blocked permission) it opens the
 * visitor's email app instead.
 *
 * A little eye inside the button follows the cursor around the page, and gets
 * excited (widens, dilates, sparkles) when you hover the button.
 */
export default function CopyEmail({
  className,
  onCopied,
  ...rest
}: { className?: string; onCopied?: () => void } & React.HTMLAttributes<HTMLButtonElement>) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  const eyeRef = useRef<SVGSVGElement>(null);
  const pupilRef = useRef<SVGGElement>(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Pupil follows the pointer anywhere on the page
  useEffect(() => {
    const eye = eyeRef.current, pupil = pupilRef.current;
    if (!eye || !pupil) return;
    let raf = 0, px = 0, py = 0;
    const MAX = 3; // how far the pupil can travel, in SVG units

    const update = () => {
      raf = 0;
      const r = eye.getBoundingClientRect();
      if (!r.width) return;
      const dx = px - (r.left + r.width / 2);
      const dy = py - (r.top + r.height / 2);
      const dist = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, dist / 120) * MAX;
      pupil.style.transform = `translate(${(dx / dist) * reach}px, ${(dy / dist) * reach}px)`;
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
      onCopied?.();
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button type="button" className={`btn copy-btn ${className ?? ""}`} onClick={copy} {...rest}>
      <svg className="copy-eye" ref={eyeRef} viewBox="-12 -12 24 24" width="22" height="22" aria-hidden="true">
        {/* excitement lines, shown on hover */}
        <g className="copy-eye-rays">
          <path d="M0 -11.2 V-9" />
          <path d="M-7.4 -8.6 L-6 -7" />
          <path d="M7.4 -8.6 L6 -7" />
        </g>
        <circle className="copy-eye-ball" r="6.5" />
        <g ref={pupilRef} className="copy-eye-track">
          <circle className="copy-eye-pupil" r="2.8" />
          <circle className="copy-eye-glint" cx="1" cy="-1.1" r="0.9" />
        </g>
      </svg>
      {/* both labels share one grid cell, so the button keeps its width when the text swaps */}
      <span className="copy-label" aria-live="polite">
        <span style={{ visibility: copied ? "hidden" : "visible" }}>COPY EMAIL</span>
        <span style={{ visibility: copied ? "visible" : "hidden" }} aria-hidden={!copied}>
          COPIED
        </span>
      </span>
    </button>
  );
}

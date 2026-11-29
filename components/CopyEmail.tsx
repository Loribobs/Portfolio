"use client";

import { useEffect, useRef, useState } from "react";
import { email } from "@/lib/content";

/**
 * "Copy Email" button: copies the address to the clipboard and briefly shows "Copied".
 * If the clipboard isn't available (old browser, blocked permission) it opens the
 * visitor's email app instead.
 *
 * Two little eyes inside the button follow the cursor around the page, and gets
 * excited (widens, dilates, sparkles) when you hover the button.
 */
export default function CopyEmail({
  className,
  onCopied,
  ...rest
}: { className?: string; onCopied?: () => void } & React.HTMLAttributes<HTMLButtonElement>) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  const ballRefs = useRef<(SVGCircleElement | null)[]>([]);
  const pupilRefs = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Each pupil follows the pointer anywhere on the page
  useEffect(() => {
    let raf = 0, px = 0, py = 0;
    const MAX = 3; // how far a pupil can travel, in SVG units

    const update = () => {
      raf = 0;
      ballRefs.current.forEach((ball, i) => {
        const pupil = pupilRefs.current[i];
        if (!ball || !pupil) return;
        const r = ball.getBoundingClientRect();
        if (!r.width) return;
        const dx = px - (r.left + r.width / 2);
        const dy = py - (r.top + r.height / 2);
        const dist = Math.hypot(dx, dy) || 1;
        const reach = Math.min(1, dist / 120) * MAX;
        pupil.style.transform = `translate(${(dx / dist) * reach}px, ${(dy / dist) * reach}px)`;
      });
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
      {/* both labels share one grid cell, so the button keeps its width when the text swaps */}
      <span className="copy-label" aria-live="polite">
        <span style={{ visibility: copied ? "hidden" : "visible" }}>COPY EMAIL</span>
        <span style={{ visibility: copied ? "visible" : "hidden" }} aria-hidden={!copied}>
          COPIED
        </span>
      </span>
      <svg className="copy-eye" viewBox="-9 -12 32 22" width="30" height="21" aria-hidden="true">
        {/* excitement lines, shown on hover */}
        <g className="copy-eye-rays">
          <path d="M7 -11.4 V-9.2" />
          <path d="M-2.2 -10.2 L-1.2 -8.4" />
          <path d="M16.2 -10.2 L15.2 -8.4" />
        </g>
        {[0, 14].map((x, i) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <circle className="copy-eye-ball" r="6.2" ref={(el) => { ballRefs.current[i] = el; }} />
            <g className="copy-eye-track" ref={(el) => { pupilRefs.current[i] = el; }}>
              <circle className="copy-eye-pupil" r="2.7" />
              <circle className="copy-eye-glint" cx="1" cy="-1.1" r="0.9" />
            </g>
          </g>
        ))}
      </svg>
    </button>
  );
}

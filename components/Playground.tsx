"use client";

import { useEffect, useMemo, useRef, useState } from "react";

/**
 * UI playground: six small, live components that show interaction craft.
 * Everything is built with plain React + CSS (no libraries) and respects reduced motion.
 */

const pad = (n: number) => String(n).padStart(2, "0");

function Tile({ n, name, className, children }: { n: number; name: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={`pg-tile ${className ?? ""}`} data-reveal style={{ "--d": `${(n - 1) * 0.06}s` } as React.CSSProperties}>
      <div className="pg-stage">{children}</div>
      <p className="pg-name mono-label">
        {pad(n)} — {name}
      </p>
    </div>
  );
}

/* 01 — rolling-digit balance with a sparkline that redraws */
function Odometer() {
  const [value, setValue] = useState(124580.2);
  const [seed, setSeed] = useState(1);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setValue((v) => Math.max(90000, v + (Math.random() - 0.38) * 2400));
      setSeed((s) => s + 1);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);
  const text = value.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const path = useMemo(() => {
    let y = 40, d = "M0 40";
    let r = seed * 9301;
    for (let x = 10; x <= 240; x += 10) {
      r = (r * 9301 + 49297) % 233280;
      y = Math.max(8, Math.min(62, y + (r / 233280 - 0.55) * 16));
      d += ` L${x} ${y.toFixed(1)}`;
    }
    return d;
  }, [seed]);
  return (
    <div className="odo">
      <p className="odo-label">Portfolio value</p>
      <p className="odo-value" aria-label={`£${text}`}>
        <span className="odo-cur">£</span>
        {Array.from(text).map((ch, i) =>
          /\d/.test(ch) ? (
            <span className="odo-digit" key={i} aria-hidden="true">
              <span className="odo-reel" style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>
                {"0123456789".split("").map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </span>
            </span>
          ) : (
            <span key={i} aria-hidden="true">{ch}</span>
          )
        )}
      </p>
      <svg className="odo-spark" viewBox="0 0 240 70" preserveAspectRatio="none" aria-hidden="true">
        <path key={seed} d={path} pathLength={1} />
      </svg>
    </div>
  );
}

/* 02 — springy toggle */
function Toggle() {
  const [on, setOn] = useState(true);
  return (
    <div className="tg">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        className={`tg-switch ${on ? "is-on" : ""}`}
        onClick={() => setOn((v) => !v)}
      >
        <span className="tg-knob" />
      </button>
      <p className="tg-label">
        Round-ups <span key={String(on)}>{on ? "on" : "off"}</span>
      </p>
    </div>
  );
}

/* 03 — segmented control with a sliding pill and morphing bars */
const RANGES = ["1D", "1W", "1M", "1Y"] as const;
const BARS: Record<(typeof RANGES)[number], number[]> = {
  "1D": [30, 42, 38, 55, 48, 62, 58, 70],
  "1W": [52, 40, 64, 58, 72, 66, 80, 76],
  "1M": [20, 34, 48, 44, 60, 72, 68, 88],
  "1Y": [70, 58, 46, 62, 54, 76, 84, 96],
};
function Segmented() {
  const [i, setI] = useState(2);
  return (
    <div className="seg">
      <div className="seg-bars" aria-hidden="true">
        {BARS[RANGES[i]].map((h, k) => (
          <span key={k} style={{ height: `${h}%`, transitionDelay: `${k * 25}ms` }} />
        ))}
      </div>
      <div className="seg-ctrl" role="tablist" style={{ "--i": i } as React.CSSProperties}>
        <span className="seg-pill" aria-hidden="true" />
        {RANGES.map((r, k) => (
          <button key={r} type="button" role="tab" aria-selected={k === i} onClick={() => setI(k)}>
            {r}
          </button>
        ))}
      </div>
    </div>
  );
}

/* 04 — magnetic button with a ripple */
function Magnetic() {
  const area = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  useEffect(() => {
    const a = area.current, b = btn.current;
    if (!a || !b || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      const r = a.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * 0.28;
      const y = (e.clientY - (r.top + r.height / 2)) * 0.28;
      b.style.transform = `translate(${x}px, ${y}px)`;
    };
    const leave = () => { b.style.transform = ""; };
    a.addEventListener("pointermove", move);
    a.addEventListener("pointerleave", leave);
    return () => { a.removeEventListener("pointermove", move); a.removeEventListener("pointerleave", leave); };
  }, []);
  const click = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const id = Date.now();
    setRipples((rs) => [...rs, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
    window.setTimeout(() => setRipples((rs) => rs.filter((q) => q.id !== id)), 700);
  };
  return (
    <div className="mag" ref={area}>
      <button type="button" className="mag-btn" ref={btn} onClick={click}>
        Invest now
        {ripples.map((r) => (
          <span key={r.id} className="mag-ripple" style={{ left: r.x, top: r.y }} />
        ))}
      </button>
    </div>
  );
}

/* 05 — notification stack that fans out */
const NOTES = [
  { t: "Deposit received", s: "£2,500.00 added to your wallet" },
  { t: "Interest paid", s: "Eurobond Fund · +£48.20" },
  { t: "KYC approved", s: "You're ready to invest" },
];
function Stack() {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      className={`stk ${open ? "is-open" : ""}`}
      aria-expanded={open}
      aria-label="Notifications"
      onClick={() => setOpen((v) => !v)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {NOTES.map((n, i) => (
        <span className="stk-card" key={n.t} style={{ "--k": i } as React.CSSProperties}>
          <span className="stk-dot" />
          <span>
            <strong>{n.t}</strong>
            <em>{n.s}</em>
          </span>
        </span>
      ))}
    </button>
  );
}

/* 06 — allocation slider driving a donut */
function Allocation() {
  const [v, setV] = useState(60);
  return (
    <div className="alc">
      <div className="alc-donut" style={{ "--v": v } as React.CSSProperties} aria-hidden="true">
        <span>{v}%</span>
      </div>
      <div className="alc-side">
        <p><i className="alc-a" /> Eurobonds <b>{v}%</b></p>
        <p><i className="alc-b" /> Mutual funds <b>{100 - v}%</b></p>
        <input
          className="alc-range"
          type="range"
          min={0}
          max={100}
          value={v}
          aria-label="Eurobond allocation"
          onChange={(e) => setV(Number(e.target.value))}
          style={{ "--v": v } as React.CSSProperties}
        />
      </div>
    </div>
  );
}

export default function Playground() {
  return (
    <div className="pg-grid">
      <Tile n={1} name="Odometer" className="pg-wide"><Odometer /></Tile>
      <Tile n={2} name="Spring toggle"><Toggle /></Tile>
      <Tile n={3} name="Segmented control"><Segmented /></Tile>
      <Tile n={4} name="Magnetic button"><Magnetic /></Tile>
      <Tile n={5} name="Notification stack"><Stack /></Tile>
      <Tile n={6} name="Allocation" className="pg-wide"><Allocation /></Tile>
    </div>
  );
}

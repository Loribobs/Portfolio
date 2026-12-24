"use client";

import { useEffect, useState } from "react";

/** "London, UK · 14:32" with a blinking colon, ticking every second */
export default function LiveClock({ city, timeZone }: { city: string; timeZone: string }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const parts = now
    ? new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(now)
    : [];
  const h = parts.find((p) => p.type === "hour")?.value ?? "--";
  const m = parts.find((p) => p.type === "minute")?.value ?? "--";
  return (
    <span className="clock">
      <span className="clock-dot" aria-hidden="true" />
      {city} <span className="clock-sep">·</span>{" "}
      <time suppressHydrationWarning>
        {h}
        <span className="clock-colon">:</span>
        {m}
      </time>
    </span>
  );
}

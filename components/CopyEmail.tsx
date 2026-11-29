"use client";

import { useEffect, useRef, useState } from "react";
import { email } from "@/lib/content";

/**
 * "Copy Email" button: copies the address to the clipboard and briefly shows "Copied".
 * If the clipboard isn't available (old browser, blocked permission) it opens the
 * visitor's email app instead.
 */
export default function CopyEmail({
  className,
  onCopied,
  ...rest
}: { className?: string; onCopied?: () => void } & React.HTMLAttributes<HTMLButtonElement>) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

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
    <button type="button" className={`btn ${className ?? ""}`} onClick={copy} {...rest}>
      {/* both labels share one grid cell, so the button keeps its width when the text swaps */}
      <span className="copy-label" aria-live="polite">
        <span style={{ visibility: copied ? "hidden" : "visible" }}>COPY EMAIL</span>
        <span style={{ visibility: copied ? "visible" : "hidden" }} aria-hidden={!copied}>
          COPIED ✓
        </span>
      </span>
    </button>
  );
}

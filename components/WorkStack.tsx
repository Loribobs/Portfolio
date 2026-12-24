"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import FluidMedia from "./FluidMedia";
import Video from "./Video";
import type { Project } from "@/lib/content";

type Item = Project & { tags: string[] };

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Selected work as a stack of cards. Each card pins near the top of the screen and the
 * next one slides up over it; the card underneath eases back (smaller, dimmer) as it's
 * covered, like a deck being dealt. Plain list on phones and with reduced motion.
 */
export default function WorkStack({ items }: { items: Item[] }) {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(list.querySelectorAll<HTMLElement>(".ws-card"));
    let raf = 0;

    const update = () => {
      raf = 0;
      cards.forEach((card, i) => {
        const inner = card.firstElementChild as HTMLElement | null;
        const next = cards[i + 1];
        if (!inner) return;
        if (!next || window.innerWidth < 810) {
          inner.style.transform = "";
          inner.style.filter = "";
          return;
        }
        const a = card.getBoundingClientRect();
        const b = next.getBoundingClientRect();
        // 0 while the next card is a full card-height below, 1 once it has covered this one
        const p = Math.min(1, Math.max(0, 1 - (b.top - a.top) / a.height));
        inner.style.transform = `scale(${1 - p * 0.07}) translateY(${-p * 24}px)`;
        inner.style.filter = `brightness(${1 - p * 0.55})`;
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="ws" ref={listRef}>
      {items.map((p, i) => (
        <article className="ws-card" key={p.slug} style={{ "--i": i } as React.CSSProperties}>
          <div className="ws-inner">
            <Link href={`/work/${p.slug}`} className="ws-link card-link">
              <div className="ws-text">
                <span className="ws-n">{pad(i + 1)}</span>
                <h3 className="ws-title">{p.title}</h3>
                <p className="ws-desc">{p.description}</p>
                <ul className="ws-tags">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <span className="ws-cta">
                  View case study <span aria-hidden="true">→</span>
                </span>
              </div>
              <FluidMedia className="ws-media card-media" style={{ background: p.color }}>
                {p.video && (
                  <Video
                    src={p.video}
                    poster={`/videos/posters/${p.slug}.jpg`}
                    label={p.title}
                    fit={p.fit}
                    ratio={p.mobileRatio}
                  />
                )}
              </FluidMedia>
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

import type { Fact } from "@/lib/work/types";

/** Role / team / timeline row. A fact with an href renders as a button (e.g. Live Website). */
export default function Facts({ facts }: { facts: Fact[] }) {
  return (
    <dl className="wk-facts">
      {facts.map((f, i) => (
        <div key={f.label} data-reveal style={{ "--d": `${0.2 + i * 0.06}s` } as React.CSSProperties}>
          <dt>{f.label}</dt>
          <dd>
            {f.href ? (
              <a className="wk-fact-btn" href={f.href} target="_blank" rel="noopener noreferrer">
                {f.value} <span aria-hidden="true">↗</span>
              </a>
            ) : (
              f.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

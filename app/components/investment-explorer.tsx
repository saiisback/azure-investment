"use client";

import { useState } from "react";
import { strategies } from "../investment-content";

export default function InvestmentExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = strategies[activeIndex];

  return (
    <div className="investment-explorer">
      <div
        className="investment-explorer__tabs"
        aria-label="Investment categories"
      >
        {strategies.map((strategy, index) => (
          <button
            key={strategy.name}
            type="button"
            aria-pressed={index === activeIndex}
            onClick={() => setActiveIndex(index)}
          >
            {strategy.name}
          </button>
        ))}
      </div>

      <article className="investment-explorer__story" aria-live="polite">
        <p className="eyebrow">{active.eyebrow}</p>
        <h3>{active.title}</h3>
        <p>{active.description}</p>
      </article>

      <aside
        className="investment-explorer__metric"
        aria-label={`${active.name}: ${active.metricLabel}`}
      >
        <span aria-hidden="true">↗</span>
        <strong>{active.metric}</strong>
        <p>{active.metricLabel}</p>
      </aside>
    </div>
  );
}

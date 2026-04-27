import React from "react";

export default function QuoteBlock({ quote, attribution, testId }) {
  return (
    <figure
      className="rounded-[14px] p-7 sm:p-9 bg-white"
      style={{ border: "1px solid var(--ic-border)", borderLeft: "3px solid var(--ic-primary)" }}
      data-testid={testId}
    >
      <blockquote className="font-serif text-[19px] sm:text-[22px] leading-[1.55]" style={{ color: "var(--ic-text)" }}>
        “{quote}”
      </blockquote>
      <figcaption className="mt-4 text-[12px]" style={{ color: "var(--ic-muted)" }}>
        {attribution}
      </figcaption>
    </figure>
  );
}

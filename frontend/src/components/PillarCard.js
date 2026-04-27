import React from "react";

const ICONS = {
  eq: (
    <g>
      <circle cx="22" cy="22" r="14" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14 22 A 8 8 0 0 1 30 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <circle cx="17" cy="30" r="1.5" fill="currentColor" />
      <circle cx="22" cy="32" r="1.5" fill="currentColor" />
      <circle cx="27" cy="30" r="1.5" fill="currentColor" />
    </g>
  ),
  inner: (
    <g>
      <circle cx="22" cy="22" r="14" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="22" cy="22" r="8" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="22" cy="22" r="2.5" fill="currentColor" />
    </g>
  ),
  coach: (
    <g>
      <circle cx="14" cy="22" r="3" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="30" cy="22" r="3" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path d="M14 22 L 30 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M9 14 L 35 30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <path d="M35 14 L 9 30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    </g>
  ),
  craft: (
    <g>
      {Array.from({ length: 3 }).map((_, r) =>
        Array.from({ length: 3 }).map((_, c) => {
          const x = 10 + c * 8;
          const y = 10 + r * 8;
          const hl = r === 1 && c === 1;
          return (
            <rect
              key={`${r}-${c}`}
              x={x}
              y={y}
              width={6}
              height={6}
              rx="1.2"
              stroke="currentColor"
              strokeWidth="1.5"
              fill={hl ? "currentColor" : "none"}
              opacity={hl ? 0.9 : 1}
            />
          );
        })
      )}
    </g>
  ),
};

export default function PillarCard({ title, desc, bullets = [], iconKey = "eq", id }) {
  return (
    <div
      id={id}
      data-testid={`pillar-card-${iconKey}`}
      className="ic-card p-6 h-full flex flex-col transition-[box-shadow,border-color] hover:shadow-[var(--ic-shadow-sm)]"
      style={{ borderColor: "var(--ic-border)" }}
    >
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" style={{ color: "var(--ic-dark)" }} aria-hidden="true">
        {ICONS[iconKey] || ICONS.eq}
      </svg>
      <h3 className="mt-5 text-[17px] font-semibold" style={{ color: "var(--ic-dark)" }}>{title}</h3>
      <p className="mt-2 text-[14px]" style={{ color: "var(--ic-muted)", lineHeight: 1.6 }}>{desc}</p>
      {bullets.length > 0 && (
        <ul className="mt-4 space-y-1.5 text-[13px]" style={{ color: "var(--ic-muted)" }}>
          {bullets.map((b, i) => (
            <li key={i} className="flex gap-2">
              <span aria-hidden="true" style={{ color: "var(--ic-primary)" }}>—</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

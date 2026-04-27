import React, { useEffect, useRef, useState } from "react";

// A quiet compass SVG. No fills, 1.5px stroke. Animates slowly.
export default function CompassSVG({ size = 360, spin = true, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 360 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Inner Compass mark"
      data-testid="compass-svg"
    >
      {/* Outer ring */}
      <circle cx="180" cy="180" r="168" stroke="rgba(8,80,65,0.15)" strokeWidth="1.5" />
      <circle cx="180" cy="180" r="142" stroke="rgba(8,80,65,0.22)" strokeWidth="1.5" />

      {/* Spinning group — ticks + rose */}
      <g className={spin ? "ic-compass-slow" : ""} style={{ transformOrigin: "180px 180px" }}>
        {/* Tick marks */}
        {Array.from({ length: 48 }).map((_, i) => {
          const angle = (i * 360) / 48;
          const long = i % 4 === 0;
          return (
            <line
              key={i}
              x1="180"
              y1={long ? 40 : 48}
              x2="180"
              y2={long ? 60 : 58}
              stroke={long ? "rgba(8,80,65,0.55)" : "rgba(8,80,65,0.28)"}
              strokeWidth="1.5"
              strokeLinecap="round"
              transform={`rotate(${angle} 180 180)`}
            />
          );
        })}
        {/* Rose (north up) */}
        <g>
          <path d="M180 92 L192 180 L180 172 L168 180 Z" stroke="#085041" strokeWidth="1.5" strokeLinejoin="round" fill="rgba(15,110,86,0.06)" />
          <path d="M180 268 L192 180 L180 188 L168 180 Z" stroke="rgba(8,80,65,0.45)" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M92 180 L180 168 L172 180 L180 192 Z" stroke="rgba(8,80,65,0.45)" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M268 180 L180 168 L188 180 L180 192 Z" stroke="rgba(8,80,65,0.45)" strokeWidth="1.5" strokeLinejoin="round" />
        </g>
      </g>

      {/* Center pin */}
      <circle cx="180" cy="180" r="3.5" fill="#085041" />
      <circle cx="180" cy="180" r="8" stroke="rgba(8,80,65,0.35)" strokeWidth="1.5" />

      {/* North letter */}
      <text x="180" y="28" textAnchor="middle" fontFamily="Inter, system-ui" fontSize="11" fontWeight="600" letterSpacing="0.2em" fill="#085041">N</text>
    </svg>
  );
}

export function CompassMark({ size = 22, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="10.25" stroke="#085041" strokeWidth="1.5" />
      <path d="M12 4.5 L13 12 L12 11.3 L11 12 Z" fill="#085041" />
      <circle cx="12" cy="12" r="1.3" fill="#085041" />
    </svg>
  );
}

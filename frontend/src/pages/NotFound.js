import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="ic-container py-28 text-center" data-testid="page-notfound">
      <div className="eyebrow">404</div>
      <h1 className="mt-3 font-serif text-[40px] sm:text-[52px]" style={{ color: "var(--ic-dark)" }}>A missing page.</h1>
      <p className="mt-4 text-[15px] max-w-[40ch] mx-auto" style={{ color: "var(--ic-muted)" }}>
        That URL doesn’t lead anywhere. Head back home or read something in the Journal.
      </p>
      <div className="mt-7 flex gap-3 justify-center">
        <Link to="/" className="ic-btn ic-btn-primary">Back home</Link>
        <Link to="/journal" className="ic-btn ic-btn-secondary">Go to Journal</Link>
      </div>
    </div>
  );
}

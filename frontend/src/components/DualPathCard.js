import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function DualPathCard() {
  return (
    <div className="grid md:grid-cols-2 gap-5" data-testid="dual-path">
      {/* Member */}
      <div
        className="relative overflow-hidden rounded-[14px] p-8 lg:p-10"
        style={{ background: "var(--ic-subtle)", border: "1px solid rgba(15,110,86,0.18)" }}
        data-testid="dual-path-member"
      >
        <div className="eyebrow">Path one</div>
        <h3 className="mt-2 text-[26px] lg:text-[30px] font-serif" style={{ color: "var(--ic-dark)", lineHeight: 1.15 }}>
          Join as a member.
        </h3>
        <ul className="mt-6 space-y-2.5 text-[14.5px]" style={{ color: "var(--ic-text)" }}>
          <li>— Weekly cohort circles</li>
          <li>— 1:1 sessions with certified coaches</li>
          <li>— A library of practices and prompts</li>
          <li>— A community that holds you accountable</li>
        </ul>
        <Link to="/membership" className="mt-7 inline-flex items-center gap-2 text-[14px] font-medium" style={{ color: "var(--ic-dark)" }} data-testid="dual-path-member-cta">
          Explore membership <ArrowRight size={16} />
        </Link>
      </div>

      {/* Coach */}
      <div
        className="relative overflow-hidden rounded-[14px] p-8 lg:p-10 bg-white"
        style={{ border: "1px solid var(--ic-border)" }}
        data-testid="dual-path-coach"
      >
        <div className="eyebrow">Path two</div>
        <h3 className="mt-2 text-[26px] lg:text-[30px] font-serif" style={{ color: "var(--ic-dark)", lineHeight: 1.15 }}>
          Apply as a coach.
        </h3>
        <ul className="mt-6 space-y-2.5 text-[14.5px]" style={{ color: "var(--ic-text)" }}>
          <li>— Train in our method</li>
          <li>— Get clients without marketing</li>
          <li>— Practice with peers who care</li>
          <li>— Build a long-term coaching career</li>
        </ul>
        <Link to="/coaches#apply" className="mt-7 inline-flex items-center gap-2 text-[14px] font-medium" style={{ color: "var(--ic-dark)" }} data-testid="dual-path-coach-cta">
          Apply to coach <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}

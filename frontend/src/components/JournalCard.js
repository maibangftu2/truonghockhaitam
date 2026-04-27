import React from "react";
import { Link } from "react-router-dom";

const KIND_LABEL = { essay: "Essay", podcast: "Podcast", note: "Note" };

export default function JournalCard({ post }) {
  return (
    <Link
      to={`/journal/${post.slug}`}
      className="group ic-card p-6 flex flex-col h-full transition-[box-shadow,border-color,transform] hover:shadow-[var(--ic-shadow-sm)] hover:-translate-y-[2px]"
      data-testid={`journal-card-${post.slug}`}
    >
      <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em]" style={{ color: "var(--ic-muted)" }}>
        <span style={{ color: "var(--ic-primary)" }}>{KIND_LABEL[post.kind] || post.kind}</span>
        <span aria-hidden>·</span>
        <span>{post.read_minutes ?? 3} min</span>
      </div>
      <h3 className="mt-3 text-[20px] font-serif" style={{ color: "var(--ic-dark)", lineHeight: 1.22 }}>
        {post.title}
      </h3>
      <p className="mt-2 text-[14px] line-clamp-3" style={{ color: "var(--ic-muted)", lineHeight: 1.6 }}>
        {post.excerpt}
      </p>
      <div className="mt-5 text-[13px] font-medium" style={{ color: "var(--ic-primary)" }}>
        Read <span aria-hidden className="inline-block transition-transform group-hover:translate-x-[3px]">→</span>
      </div>
    </Link>
  );
}

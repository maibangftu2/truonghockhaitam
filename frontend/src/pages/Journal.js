import React, { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import JournalCard from "@/components/JournalCard";

const TABS = [
  { k: "all", label: "All" },
  { k: "essay", label: "Essays" },
  { k: "note", label: "Notes" },
  { k: "podcast", label: "Podcast" },
];

export default function Journal() {
  const [kind, setKind] = useState("all");
  const [q, setQ] = useState("");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (kind !== "all") params.set("kind", kind);
    if (q.trim()) params.set("q", q.trim());
    api.get(`/journal${params.toString() ? `?${params}` : ""}`)
      .then((r) => setPosts(r.data || []))
      .finally(() => setLoading(false));
  }, [kind, q]);

  return (
    <div data-testid="page-journal">
      <section className="ic-hero-overlay" style={{ paddingTop: 96, paddingBottom: 40 }}>
        <div className="ic-container">
          <div className="eyebrow">Journal</div>
          <h1 className="mt-3 font-serif text-[40px] sm:text-[52px] lg:text-[60px] leading-[1.04] tracking-[-0.02em] max-w-[20ch]" style={{ color: "var(--ic-dark)" }}>
            Notes for rereading.
          </h1>
          <p className="mt-5 max-w-[56ch] text-[16.5px]" style={{ color: "var(--ic-muted)", lineHeight: 1.6 }}>
            Essays, notes, and the occasional conversation. We write for people who scroll carefully.
          </p>
        </div>
      </section>

      <section className="border-t" style={{ borderColor: "var(--ic-border)" }}>
        <div className="ic-container py-5 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center gap-1 bg-white rounded-[10px] p-1 border" style={{ borderColor: "var(--ic-border)" }} data-testid="journal-tabs">
            {TABS.map((t) => (
              <button
                key={t.k}
                onClick={() => setKind(t.k)}
                className="px-3.5 py-1.5 rounded-[8px] text-[13px] transition-colors"
                style={kind === t.k ? { background: "var(--ic-dark)", color: "var(--ic-primary-ink)" } : { color: "var(--ic-muted)" }}
                data-testid={`journal-tab-${t.k}`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <input
            className="ic-input sm:max-w-xs"
            placeholder="Search…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search journal"
            data-testid="journal-search"
          />
        </div>
      </section>

      <section className="ic-section pt-10">
        <div className="ic-container">
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 3 }).map((_, i) => <div key={i} className="ic-card h-[240px] animate-pulse" />)}
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-20 text-[14px]" style={{ color: "var(--ic-muted)" }} data-testid="journal-empty">
              Nothing here yet. Try a different filter.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {posts.map((p) => <JournalCard key={p.id} post={p} />)}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

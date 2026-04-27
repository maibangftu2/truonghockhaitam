import React, { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function StatCard({ label, total, news, to }) {
  return (
    <Link to={to} className="ic-admin-card p-6 flex flex-col gap-2 hover:shadow-[var(--ic-shadow-sm)] transition-shadow" data-testid={`stat-${label.toLowerCase().replace(/\s/g, "-")}`}>
      <div className="eyebrow">{label}</div>
      <div className="flex items-baseline gap-2 mt-1">
        <span className="text-[30px] font-semibold" style={{ color: "var(--ic-dark)" }}>{total ?? 0}</span>
        {typeof news === "number" && (
          <span className="text-[12px] px-2 py-0.5 rounded-full" style={{ background: news > 0 ? "rgba(216,90,48,0.12)" : "var(--ic-subtle)", color: news > 0 ? "#B04024" : "var(--ic-dark)" }}>
            {news} new
          </span>
        )}
      </div>
      <div className="mt-3 text-[13px] flex items-center gap-1" style={{ color: "var(--ic-primary)" }}>Open <ArrowRight size={13} /></div>
    </Link>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  useEffect(() => { api.get("/admin/stats").then((r) => setStats(r.data)); }, []);

  return (
    <div data-testid="page-admin-dashboard">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <div className="eyebrow">Dashboard</div>
          <h1 className="mt-2 font-serif text-[30px]" style={{ color: "var(--ic-dark)" }}>Inbox first.</h1>
        </div>
      </div>

      {!stats ? (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => <div key={i} className="ic-admin-card p-6 h-[140px] animate-pulse" />)}
        </div>
      ) : (
        <>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Waitlist" total={stats.waitlist.total} news={stats.waitlist.new} to="/admin/inbox/waitlist" />
            <StatCard label="Coach applications" total={stats.coach_applications.total} news={stats.coach_applications.new} to="/admin/inbox/coach-applications" />
            <StatCard label="Contact" total={stats.contact.total} news={stats.contact.new} to="/admin/inbox/contact" />
            <StatCard label="Newsletter" total={stats.newsletter.total} to="/admin/inbox/newsletter" />
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Link to="/admin/journal" className="ic-admin-card p-6 hover:shadow-[var(--ic-shadow-sm)]">
              <div className="eyebrow">Journal</div>
              <div className="mt-2 font-serif text-[22px]" style={{ color: "var(--ic-dark)" }}>{stats.journal.published} published</div>
              <div className="text-[13px]" style={{ color: "var(--ic-muted)" }}>{stats.journal.total} total entries</div>
              <div className="mt-4 text-[13px] flex items-center gap-1" style={{ color: "var(--ic-primary)" }}>Manage journal <ArrowRight size={13} /></div>
            </Link>
            <Link to="/admin/coaches" className="ic-admin-card p-6 hover:shadow-[var(--ic-shadow-sm)]">
              <div className="eyebrow">Coaches</div>
              <div className="mt-2 font-serif text-[22px]" style={{ color: "var(--ic-dark)" }}>{stats.coaches.active} active</div>
              <div className="text-[13px]" style={{ color: "var(--ic-muted)" }}>{stats.coaches.total} total profiles</div>
              <div className="mt-4 text-[13px] flex items-center gap-1" style={{ color: "var(--ic-primary)" }}>Manage coaches <ArrowRight size={13} /></div>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

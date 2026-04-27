import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { api, API } from "@/lib/api";
import { getToken } from "@/lib/auth";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const TITLES = {
  "waitlist": "Waitlist submissions",
  "coach-applications": "Coach applications",
  "contact": "Contact messages",
  "newsletter": "Newsletter subscribers",
};

function formatDate(v) {
  try { return new Date(v).toLocaleString(); } catch { return v; }
}

export default function AdminInbox() {
  const { kind } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [reviewed, setReviewed] = useState("all");
  const [active, setActive] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q.trim()) params.set("q", q.trim());
      if (reviewed !== "all") params.set("reviewed", reviewed);
      const r = await api.get(`/admin/inbox/${kind}${params.toString() ? `?${params}` : ""}`);
      setItems(r.data || []);
    } catch (e) {
      toast.error("Could not load submissions.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [kind, q, reviewed]);

  const toggleReview = async (item, value) => {
    try {
      await api.post(`/admin/inbox/${kind}/${item.id}/review`, { reviewed: value });
      toast.success(value ? "Marked reviewed." : "Marked unreviewed.");
      setItems((prev) => prev.map((i) => i.id === item.id ? { ...i, reviewed: value } : i));
      if (active && active.id === item.id) setActive({ ...active, reviewed: value });
    } catch (e) { toast.error("Could not update."); }
  };

  const del = async (item) => {
    if (!window.confirm("Delete this submission? This cannot be undone.")) return;
    try {
      await api.delete(`/admin/inbox/${kind}/${item.id}`);
      setItems((prev) => prev.filter((i) => i.id !== item.id));
      setActive(null);
      toast.success("Deleted.");
    } catch (e) { toast.error("Could not delete."); }
  };

  const exportCsv = async () => {
    try {
      const res = await fetch(`${API}/admin/inbox/${kind}/export.csv`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = `${kind}-export.csv`;
      document.body.appendChild(a); a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (e) { toast.error("Export failed."); }
  };

  return (
    <div data-testid="page-admin-inbox">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <div className="eyebrow">Inbox</div>
          <h1 className="mt-2 font-serif text-[28px]" style={{ color: "var(--ic-dark)" }}>{TITLES[kind] || kind}</h1>
        </div>
        <button className="ic-btn ic-btn-secondary" onClick={exportCsv} data-testid="inbox-export">Export CSV</button>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <input className="ic-input sm:max-w-xs" placeholder="Search name, email, message…" value={q} onChange={(e) => setQ(e.target.value)} data-testid="inbox-search" />
        <select className="ic-input sm:max-w-[200px]" value={reviewed} onChange={(e) => setReviewed(e.target.value)} data-testid="inbox-filter">
          <option value="all">All</option>
          <option value="false">New only</option>
          <option value="true">Reviewed</option>
        </select>
      </div>

      <div className="mt-6 ic-admin-card overflow-hidden">
        <table className="w-full text-left text-[14px]" data-testid="inbox-table">
          <thead className="bg-[color:var(--ic-subtle)]">
            <tr className="text-[12px] uppercase tracking-[0.12em]" style={{ color: "var(--ic-muted)" }}>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Preview</th>
              <th className="py-3 px-4">Received</th>
              <th className="py-3 px-4"></th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr><td colSpan={6} className="py-10 text-center" style={{ color: "var(--ic-muted)" }}>Loading…</td></tr>
            )}
            {!loading && items.length === 0 && (
              <tr><td colSpan={6} className="py-10 text-center" style={{ color: "var(--ic-muted)" }} data-testid="inbox-empty">No submissions yet.</td></tr>
            )}
            {items.map((it) => {
              const preview = it.message || it.motivation || it.background || it.why || "—";
              return (
                <tr key={it.id} className="border-t cursor-pointer hover:bg-[color:var(--ic-subtle)]" style={{ borderColor: "var(--ic-border)" }} onClick={() => setActive(it)} data-testid={`inbox-row-${it.id}`}>
                  <td className="py-3 px-4">
                    {it.reviewed ? (
                      <span className="text-[12px] px-2 py-0.5 rounded-full" style={{ background: "var(--ic-subtle)", color: "var(--ic-dark)" }}>Reviewed</span>
                    ) : (
                      <span className="text-[12px] px-2 py-0.5 rounded-full" style={{ background: "rgba(216,90,48,0.12)", color: "#B04024" }}>New</span>
                    )}
                  </td>
                  <td className="py-3 px-4">{it.name || "—"}</td>
                  <td className="py-3 px-4">{it.email}</td>
                  <td className="py-3 px-4 max-w-[280px] truncate" style={{ color: "var(--ic-muted)" }}>{preview}</td>
                  <td className="py-3 px-4 text-[12.5px]" style={{ color: "var(--ic-muted)" }}>{formatDate(it.created_at)}</td>
                  <td className="py-3 px-4 text-right">
                    <button onClick={(e) => { e.stopPropagation(); toggleReview(it, !it.reviewed); }} className="ic-btn ic-btn-ghost px-2 text-[12px]" data-testid={`inbox-review-${it.id}`}>
                      {it.reviewed ? "Unmark" : "Mark reviewed"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>{active?.name || active?.email}</DialogTitle>
          </DialogHeader>
          {active && (
            <div className="grid gap-3 text-[14px]" data-testid="inbox-detail">
              <div className="text-[12.5px]" style={{ color: "var(--ic-muted)" }}>
                {active.email} · {formatDate(active.created_at)}
                {active.source ? ` · source: ${active.source}` : ""}
              </div>
              {active.subject && <div><span className="eyebrow">Subject</span><div>{active.subject}</div></div>}
              {active.motivation && <div><span className="eyebrow">Why now</span><p className="mt-1 whitespace-pre-wrap">{active.motivation}</p></div>}
              {active.background && <div><span className="eyebrow">Background</span><p className="mt-1 whitespace-pre-wrap">{active.background}</p></div>}
              {active.why && <div><span className="eyebrow">Why here</span><p className="mt-1 whitespace-pre-wrap">{active.why}</p></div>}
              {active.specialties && <div><span className="eyebrow">Specialties</span><div>{active.specialties}</div></div>}
              {active.links && <div><span className="eyebrow">Links</span><div className="break-words">{active.links}</div></div>}
              {active.message && <div><span className="eyebrow">Message</span><p className="mt-1 whitespace-pre-wrap">{active.message}</p></div>}
              <div className="flex gap-2 pt-3">
                <button onClick={() => toggleReview(active, !active.reviewed)} className="ic-btn ic-btn-secondary">{active.reviewed ? "Unmark reviewed" : "Mark as reviewed"}</button>
                <button onClick={() => del(active)} className="ic-btn" style={{ color: "#B42318", background: "rgba(180,35,24,0.06)" }} data-testid="inbox-delete">Delete</button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

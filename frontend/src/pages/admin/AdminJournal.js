import React, { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const EMPTY = {
  title: "",
  slug: "",
  kind: "essay",
  excerpt: "",
  body: "",
  cover_url: "",
  author: "Inner Compass",
  read_minutes: 4,
  published: true,
  tags: "",
};

export default function AdminJournal() {
  const [posts, setPosts] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    api.get("/admin/journal").then((r) => setPosts(r.data || [])).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm(EMPTY); setOpen(true); };
  const openEdit = (p) => {
    setEditing(p);
    setForm({
      title: p.title, slug: p.slug, kind: p.kind, excerpt: p.excerpt, body: p.body,
      cover_url: p.cover_url || "", author: p.author || "Inner Compass",
      read_minutes: p.read_minutes || 4, published: !!p.published,
      tags: (p.tags || []).join(", "),
    });
    setOpen(true);
  };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        read_minutes: Number(form.read_minutes) || 4,
        tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      };
      if (!payload.slug) delete payload.slug;
      if (editing) {
        await api.put(`/admin/journal/${editing.id}`, payload);
        toast.success("Entry updated.");
      } else {
        await api.post("/admin/journal", payload);
        toast.success("Entry created.");
      }
      setOpen(false);
      load();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Could not save.");
    } finally {
      setSaving(false);
    }
  };

  const del = async (p) => {
    if (!window.confirm(`Delete “${p.title}”? This cannot be undone.`)) return;
    try {
      await api.delete(`/admin/journal/${p.id}`);
      toast.success("Deleted.");
      load();
    } catch (e) { toast.error("Could not delete."); }
  };

  return (
    <div data-testid="page-admin-journal">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <div className="eyebrow">Journal CMS</div>
          <h1 className="mt-2 font-serif text-[28px]" style={{ color: "var(--ic-dark)" }}>Drafts are allowed.</h1>
        </div>
        <button className="ic-btn ic-btn-primary" onClick={openNew} data-testid="journal-new">
          <Plus size={16} /> New entry
        </button>
      </div>

      <div className="mt-8 ic-admin-card overflow-hidden">
        <table className="w-full text-left text-[14px]">
          <thead className="bg-[color:var(--ic-subtle)]">
            <tr className="text-[12px] uppercase tracking-[0.12em]" style={{ color: "var(--ic-muted)" }}>
              <th className="py-3 px-4">Title</th>
              <th className="py-3 px-4">Kind</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Updated</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && <tr><td colSpan={5} className="py-10 text-center" style={{ color: "var(--ic-muted)" }}>Loading…</td></tr>}
            {!loading && posts.length === 0 && <tr><td colSpan={5} className="py-10 text-center" style={{ color: "var(--ic-muted)" }}>No entries yet.</td></tr>}
            {posts.map((p) => (
              <tr key={p.id} className="border-t" style={{ borderColor: "var(--ic-border)" }} data-testid={`journal-row-${p.slug}`}>
                <td className="py-3 px-4">
                  <div className="font-medium" style={{ color: "var(--ic-dark)" }}>{p.title}</div>
                  <div className="text-[12px]" style={{ color: "var(--ic-muted)" }}>/{p.slug}</div>
                </td>
                <td className="py-3 px-4 capitalize">{p.kind}</td>
                <td className="py-3 px-4">
                  <span className="text-[12px] px-2 py-0.5 rounded-full" style={p.published ? { background: "var(--ic-subtle)", color: "var(--ic-dark)" } : { background: "rgba(95,94,90,0.12)", color: "var(--ic-muted)" }}>
                    {p.published ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="py-3 px-4 text-[12.5px]" style={{ color: "var(--ic-muted)" }}>{new Date(p.updated_at || p.created_at).toLocaleDateString()}</td>
                <td className="py-3 px-4 text-right">
                  <div className="inline-flex gap-1">
                    {p.published && (
                      <Link to={`/journal/${p.slug}`} target="_blank" rel="noreferrer" className="ic-btn ic-btn-ghost px-2" title="View"><ExternalLink size={14} /></Link>
                    )}
                    <button onClick={() => openEdit(p)} className="ic-btn ic-btn-ghost px-2" data-testid={`journal-edit-${p.slug}`}><Pencil size={14} /></button>
                    <button onClick={() => del(p)} className="ic-btn ic-btn-ghost px-2" style={{ color: "#B42318" }} data-testid={`journal-delete-${p.slug}`}><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit entry" : "New entry"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={save} className="grid gap-4" data-testid="journal-form">
            <label className="grid gap-1.5">
              <span className="text-[13px] font-medium">Title</span>
              <input required className="ic-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} data-testid="journal-form-title" />
            </label>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="grid gap-1.5">
                <span className="text-[13px] font-medium">Slug <span className="text-[11px]" style={{ color: "var(--ic-muted)" }}>(leave blank to auto-generate)</span></span>
                <input className="ic-input" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} data-testid="journal-form-slug" />
              </label>
              <label className="grid gap-1.5">
                <span className="text-[13px] font-medium">Kind</span>
                <select className="ic-input" value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value })} data-testid="journal-form-kind">
                  <option value="essay">Essay</option>
                  <option value="note">Note</option>
                  <option value="podcast">Podcast</option>
                </select>
              </label>
            </div>
            <label className="grid gap-1.5">
              <span className="text-[13px] font-medium">Excerpt</span>
              <textarea rows={2} className="ic-textarea" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} data-testid="journal-form-excerpt" />
            </label>
            <label className="grid gap-1.5">
              <span className="text-[13px] font-medium">Body</span>
              <textarea rows={12} className="ic-textarea font-serif" value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} data-testid="journal-form-body" />
              <span className="text-[11.5px]" style={{ color: "var(--ic-muted)" }}>Paragraphs are separated by a blank line.</span>
            </label>
            <div className="grid sm:grid-cols-3 gap-4">
              <label className="grid gap-1.5">
                <span className="text-[13px] font-medium">Author</span>
                <input className="ic-input" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
              </label>
              <label className="grid gap-1.5">
                <span className="text-[13px] font-medium">Read minutes</span>
                <input type="number" min="1" max="120" className="ic-input" value={form.read_minutes} onChange={(e) => setForm({ ...form, read_minutes: e.target.value })} />
              </label>
              <label className="grid gap-1.5">
                <span className="text-[13px] font-medium">Tags</span>
                <input className="ic-input" placeholder="comma separated" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
              </label>
            </div>
            <label className="grid gap-1.5">
              <span className="text-[13px] font-medium">Cover URL (optional)</span>
              <input className="ic-input" value={form.cover_url} onChange={(e) => setForm({ ...form, cover_url: e.target.value })} />
            </label>
            <label className="flex items-center gap-2 text-[14px]">
              <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} data-testid="journal-form-published" />
              Published
            </label>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button type="button" onClick={() => setOpen(false)} className="ic-btn ic-btn-ghost">Cancel</button>
              <button type="submit" disabled={saving} className="ic-btn ic-btn-primary" data-testid="journal-form-submit">{saving ? "Saving…" : (editing ? "Update entry" : "Create entry")}</button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

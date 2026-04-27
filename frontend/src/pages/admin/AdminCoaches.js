import React, { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2 } from "lucide-react";

const EMPTY = {
  name: "",
  title: "",
  initials: "",
  specialties: "",
  languages: "English",
  approach: "",
  bio: "",
  city: "",
  link: "",
  active: true,
};

export default function AdminCoaches() {
  const [coaches, setCoaches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    api.get("/admin/coaches").then((r) => setCoaches(r.data || [])).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm(EMPTY); setOpen(true); };
  const openEdit = (c) => {
    setEditing(c);
    setForm({
      name: c.name, title: c.title || "", initials: c.initials || "",
      specialties: (c.specialties || []).join(", "),
      languages: (c.languages || []).join(", "),
      approach: c.approach || "", bio: c.bio || "",
      city: c.city || "", link: c.link || "", active: !!c.active,
    });
    setOpen(true);
  };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        specialties: form.specialties.split(",").map((s) => s.trim()).filter(Boolean),
        languages: form.languages.split(",").map((s) => s.trim()).filter(Boolean),
        initials: form.initials || undefined,
      };
      if (editing) {
        await api.put(`/admin/coaches/${editing.id}`, payload);
        toast.success("Coach updated.");
      } else {
        await api.post("/admin/coaches", payload);
        toast.success("Coach created.");
      }
      setOpen(false);
      load();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Could not save.");
    } finally {
      setSaving(false);
    }
  };

  const del = async (c) => {
    if (!window.confirm(`Remove ${c.name}?`)) return;
    try {
      await api.delete(`/admin/coaches/${c.id}`);
      toast.success("Removed.");
      load();
    } catch (e) { toast.error("Could not remove."); }
  };

  return (
    <div data-testid="page-admin-coaches">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <div className="eyebrow">Coach management</div>
          <h1 className="mt-2 font-serif text-[28px]" style={{ color: "var(--ic-dark)" }}>Keep profiles short and specific.</h1>
        </div>
        <button className="ic-btn ic-btn-primary" onClick={openNew} data-testid="coach-new"><Plus size={16} /> New coach</button>
      </div>

      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading && Array.from({ length: 4 }).map((_, i) => <div key={i} className="ic-admin-card h-[180px] animate-pulse" />)}
        {!loading && coaches.length === 0 && (
          <div className="ic-admin-card p-6 text-[14px]" style={{ color: "var(--ic-muted)" }}>No coach profiles yet.</div>
        )}
        {!loading && coaches.map((c) => (
          <article key={c.id} className="ic-admin-card p-5" data-testid={`coach-row-${c.id}`}>
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center rounded-full font-semibold text-[13px]" style={{ width: 40, height: 40, background: "var(--ic-subtle)", color: "var(--ic-dark)" }}>{c.initials || c.name.slice(0,2).toUpperCase()}</div>
                <div>
                  <div className="font-medium" style={{ color: "var(--ic-dark)" }}>{c.name}</div>
                  <div className="text-[12px]" style={{ color: "var(--ic-muted)" }}>{c.title || ""}</div>
                </div>
              </div>
              <span className="text-[11px] px-2 py-0.5 rounded-full" style={c.active ? { background: "var(--ic-subtle)", color: "var(--ic-dark)" } : { background: "rgba(95,94,90,0.12)", color: "var(--ic-muted)" }}>{c.active ? "Active" : "Hidden"}</span>
            </div>
            {(c.specialties || []).length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {c.specialties.slice(0,4).map((s) => <span key={s} className="text-[11px] px-2 py-0.5 rounded-full" style={{ background: "var(--ic-subtle)", color: "var(--ic-dark)" }}>{s}</span>)}
              </div>
            )}
            {c.approach && <p className="mt-3 text-[13px]" style={{ color: "var(--ic-muted)", lineHeight: 1.55 }}>{c.approach}</p>}
            <div className="mt-4 flex gap-2">
              <button onClick={() => openEdit(c)} className="ic-btn ic-btn-ghost text-[12px] px-2" data-testid={`coach-edit-${c.id}`}><Pencil size={13} /> Edit</button>
              <button onClick={() => del(c)} className="ic-btn ic-btn-ghost text-[12px] px-2" style={{ color: "#B42318" }} data-testid={`coach-delete-${c.id}`}><Trash2 size={13} /> Remove</button>
            </div>
          </article>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit coach" : "New coach"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={save} className="grid gap-4" data-testid="coach-form">
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="grid gap-1.5"><span className="text-[13px] font-medium">Name</span><input required className="ic-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} data-testid="coach-form-name" /></label>
              <label className="grid gap-1.5"><span className="text-[13px] font-medium">Title</span><input className="ic-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></label>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <label className="grid gap-1.5"><span className="text-[13px] font-medium">Initials</span><input maxLength={3} className="ic-input" value={form.initials} onChange={(e) => setForm({ ...form, initials: e.target.value })} /></label>
              <label className="grid gap-1.5 sm:col-span-2"><span className="text-[13px] font-medium">City</span><input className="ic-input" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></label>
            </div>
            <label className="grid gap-1.5"><span className="text-[13px] font-medium">Specialties</span><input className="ic-input" placeholder="comma separated" value={form.specialties} onChange={(e) => setForm({ ...form, specialties: e.target.value })} /></label>
            <label className="grid gap-1.5"><span className="text-[13px] font-medium">Languages</span><input className="ic-input" placeholder="comma separated" value={form.languages} onChange={(e) => setForm({ ...form, languages: e.target.value })} /></label>
            <label className="grid gap-1.5"><span className="text-[13px] font-medium">Approach</span><textarea rows={2} className="ic-textarea" value={form.approach} onChange={(e) => setForm({ ...form, approach: e.target.value })} /></label>
            <label className="grid gap-1.5"><span className="text-[13px] font-medium">Bio</span><textarea rows={5} className="ic-textarea" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} /></label>
            <label className="grid gap-1.5"><span className="text-[13px] font-medium">External link</span><input className="ic-input" value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} /></label>
            <label className="flex items-center gap-2 text-[14px]"><input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} /> Active (visible publicly)</label>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button type="button" onClick={() => setOpen(false)} className="ic-btn ic-btn-ghost">Cancel</button>
              <button type="submit" disabled={saving} className="ic-btn ic-btn-primary" data-testid="coach-form-submit">{saving ? "Saving…" : (editing ? "Update" : "Create")}</button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

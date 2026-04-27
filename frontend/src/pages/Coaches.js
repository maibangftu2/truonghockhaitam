import React, { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { toast } from "sonner";
import FormField from "@/components/FormField";
import { ArrowRight } from "lucide-react";

function CoachCard({ c }) {
  return (
    <article className="ic-card p-7 h-full flex flex-col" data-testid={`coach-card-${c.id}`}>
      <div className="flex items-start gap-4">
        <div
          className="flex items-center justify-center rounded-full font-semibold text-[15px]"
          style={{ width: 48, height: 48, background: "var(--ic-subtle)", color: "var(--ic-dark)" }}
          aria-hidden
        >
          {c.initials || c.name.slice(0, 2).toUpperCase()}
        </div>
        <div>
          <h3 className="font-serif text-[19px]" style={{ color: "var(--ic-dark)" }}>{c.name}</h3>
          <p className="text-[13px]" style={{ color: "var(--ic-muted)" }}>{c.title}{c.city ? ` · ${c.city}` : ""}</p>
        </div>
      </div>
      {c.approach && (
        <p className="mt-5 text-[14.5px]" style={{ color: "var(--ic-text)", lineHeight: 1.6 }}>{c.approach}</p>
      )}
      {c.specialties?.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {c.specialties.map((s) => (
            <span key={s} className="text-[11.5px] py-1 px-2.5 rounded-full" style={{ background: "var(--ic-subtle)", color: "var(--ic-dark)" }}>{s}</span>
          ))}
        </div>
      )}
      {c.languages?.length > 0 && (
        <div className="mt-3 text-[12px]" style={{ color: "var(--ic-muted)" }}>
          Speaks {c.languages.join(" · ")}
        </div>
      )}
      {c.bio && <p className="mt-4 text-[13.5px]" style={{ color: "var(--ic-muted)", lineHeight: 1.65 }}>{c.bio}</p>}
    </article>
  );
}

export default function Coaches() {
  const [coaches, setCoaches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", background: "", specialties: "", why: "", links: "" });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    api.get("/coaches").then((r) => { setCoaches(r.data || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (window.location.hash === "#apply") {
      const el = document.getElementById("apply");
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
    }
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const r = await api.post("/forms/coach-application", form);
      toast.success(r.data.message || "Received.");
      setSent(true);
      setForm({ name: "", email: "", background: "", specialties: "", why: "", links: "" });
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Could not submit.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div data-testid="page-coaches">
      <section className="ic-hero-overlay" style={{ paddingTop: 96, paddingBottom: 56 }}>
        <div className="ic-container grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <div className="eyebrow">Coaches</div>
            <h1 className="mt-3 font-serif text-[40px] sm:text-[52px] lg:text-[60px] leading-[1.04] tracking-[-0.02em]" style={{ color: "var(--ic-dark)" }}>
              Browse by practice, not by hype.
            </h1>
            <p className="mt-5 max-w-[60ch] text-[17px]" style={{ color: "var(--ic-muted)", lineHeight: 1.6 }}>
              Every coach trains in our method. Every one has a craft of their own.
              We read every application ourselves — expect a reply within ten days.
            </p>
          </div>
          <div className="lg:col-span-4 flex items-end justify-start lg:justify-end">
            <a href="#apply" className="ic-btn ic-btn-primary" data-testid="coaches-top-apply">Apply to coach <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="ic-section">
        <div className="ic-container">
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="ic-card p-7 h-[220px] animate-pulse" />
              ))}
            </div>
          ) : coaches.length === 0 ? (
            <div className="text-center py-10 text-[14px]" style={{ color: "var(--ic-muted)" }}>No coaches listed yet.</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {coaches.map((c) => <CoachCard key={c.id} c={c} />)}
            </div>
          )}
        </div>
      </section>

      <section id="apply" className="ic-section" style={{ background: "var(--ic-subtle)" }}>
        <div className="ic-container grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="eyebrow">Apply to coach</div>
            <h2 className="mt-3 font-serif text-[30px] sm:text-[36px]" style={{ color: "var(--ic-dark)", lineHeight: 1.12 }}>
              We ask three things.
            </h2>
            <ol className="mt-5 space-y-3 text-[15px]" style={{ color: "var(--ic-text)" }}>
              <li><span style={{ color: "var(--ic-primary)" }}>One —</span> a practice of your own.</li>
              <li><span style={{ color: "var(--ic-primary)" }}>Two —</span> craft outside coaching.</li>
              <li><span style={{ color: "var(--ic-primary)" }}>Three —</span> a refusal to perform.</li>
            </ol>
            <p className="mt-6 text-[14px]" style={{ color: "var(--ic-muted)" }}>
              We’re small. We reply to every applicant within ten days.
            </p>
          </div>
          <div className="lg:col-span-7">
            {sent ? (
              <div className="ic-card p-8" data-testid="coach-apply-success">
                <div className="eyebrow">Received</div>
                <h3 className="mt-2 font-serif text-[22px]" style={{ color: "var(--ic-dark)" }}>Thank you for applying.</h3>
                <p className="mt-3 text-[14.5px]" style={{ color: "var(--ic-muted)" }}>We read every application ourselves. Expect a reply within 10 days.</p>
                <button onClick={() => setSent(false)} className="ic-btn ic-btn-ghost mt-5">Submit another</button>
              </div>
            ) : (
              <form onSubmit={submit} className="ic-card p-7 sm:p-8 grid gap-4" data-testid="coach-apply-form">
                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField label="Your name" testId="coach-apply-name"><input className="ic-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} data-testid="coach-apply-name" /></FormField>
                  <FormField label="Email" testId="coach-apply-email"><input type="email" className="ic-input" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} data-testid="coach-apply-email" /></FormField>
                </div>
                <FormField label="Coaching background" helper="A few lines. Links welcome." testId="coach-apply-background"><textarea className="ic-textarea" required rows={4} value={form.background} onChange={(e) => setForm({ ...form, background: e.target.value })} data-testid="coach-apply-background" /></FormField>
                <FormField label="Specialties" helper="Comma-separated, e.g. EQ, transitions, early-stage founders." testId="coach-apply-specialties"><input className="ic-input" value={form.specialties} onChange={(e) => setForm({ ...form, specialties: e.target.value })} data-testid="coach-apply-specialties" /></FormField>
                <FormField label="Why here?" helper="What drew you to Inner Compass specifically." testId="coach-apply-why"><textarea className="ic-textarea" rows={4} value={form.why} onChange={(e) => setForm({ ...form, why: e.target.value })} data-testid="coach-apply-why" /></FormField>
                <FormField label="Links (optional)" testId="coach-apply-links"><input className="ic-input" value={form.links} onChange={(e) => setForm({ ...form, links: e.target.value })} data-testid="coach-apply-links" /></FormField>
                <button type="submit" disabled={submitting} className="ic-btn ic-btn-primary w-full sm:w-auto" data-testid="coach-apply-submit">{submitting ? "Sending…" : "Submit application"}</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { toast } from "sonner";
import FormField from "@/components/FormField";
import { CompassMark } from "@/components/CompassSVG";

export default function About() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (window.location.hash === "#contact") {
      const el = document.getElementById("contact");
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 150);
    }
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const r = await api.post("/forms/contact", form);
      toast.success(r.data.message || "Message received.");
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Could not send.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div data-testid="page-about">
      <section className="ic-hero-overlay" style={{ paddingTop: 96, paddingBottom: 56 }}>
        <div className="ic-container grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <div className="eyebrow">About</div>
            <h1 className="mt-3 font-serif text-[40px] sm:text-[52px] lg:text-[60px] leading-[1.04] tracking-[-0.02em]" style={{ color: "var(--ic-dark)" }}>
              A school, not a stage.
            </h1>
            <p className="mt-5 max-w-[60ch] text-[17px]" style={{ color: "var(--ic-muted)", lineHeight: 1.6 }}>
              Inner Compass is built for people who want to practice — and build — in the same room.
              We are not a guru’s brand. We are a small school that tries to get the craft right.
            </p>
          </div>
        </div>
      </section>

      <section className="ic-section border-t" style={{ borderColor: "var(--ic-border)" }}>
        <div className="ic-container grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="eyebrow">Our mission</div>
            <h2 className="mt-3 font-serif text-[26px]" style={{ color: "var(--ic-dark)", lineHeight: 1.2 }}>Inner clarity. Outer craft.</h2>
          </div>
          <div className="lg:col-span-8 space-y-5">
            <p className="font-serif text-[18px] leading-[1.75]" style={{ color: "var(--ic-text)" }}>
              We teach young adults to know themselves — and to build things with that knowing.
              We believe the split between &ldquo;personal growth&rdquo; and &ldquo;real work&rdquo; is a mistake
              of an older era. Our method keeps them together on purpose.
            </p>
            <p className="font-serif text-[18px] leading-[1.75]" style={{ color: "var(--ic-text)" }}>
              We serve English-speaking young adults in Vietnam and Southeast Asia: returning students,
              expats, people at multinationals, early founders. The first cohort runs online. We will stay small
              on purpose.
            </p>
          </div>
        </div>
      </section>

      <section className="ic-section" style={{ background: "var(--ic-subtle)" }}>
        <div className="ic-container grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="eyebrow">Why this school</div>
            <h2 className="mt-3 font-serif text-[26px]" style={{ color: "var(--ic-dark)", lineHeight: 1.2 }}>
              A founder’s note.
            </h2>
            <div className="mt-4"><CompassMark size={22} /></div>
          </div>
          <div className="lg:col-span-8 space-y-5">
            <p className="font-serif text-[17.5px] leading-[1.75]" style={{ color: "var(--ic-text)" }}>
              I spent years as a coach and years building companies. Most of the schools I saw for young adults
              picked a side. One room taught mindfulness. Another taught hustle. Neither room felt like the life
              I actually live.
            </p>
            <p className="font-serif text-[17.5px] leading-[1.75]" style={{ color: "var(--ic-text)" }}>
              Inner Compass is the school I wished I could send my own people to. The method is simple on purpose.
              The cohort is small on purpose. My face will not be on the homepage. The work will.
            </p>
            <p className="text-[13px]" style={{ color: "var(--ic-muted)" }}>— Bằng, founder</p>
          </div>
        </div>
      </section>

      <section id="contact" className="ic-section">
        <div className="ic-container grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="eyebrow">Contact</div>
            <h2 className="mt-3 font-serif text-[30px]" style={{ color: "var(--ic-dark)", lineHeight: 1.12 }}>
              Write to us plainly.
            </h2>
            <p className="mt-4 text-[14.5px]" style={{ color: "var(--ic-muted)" }}>
              If you want to partner, commission a cohort for your team, or ask a question we haven’t answered,
              this is the place.
            </p>
          </div>
          <div className="lg:col-span-7">
            {sent ? (
              <div className="ic-card p-8" data-testid="contact-success">
                <div className="eyebrow">Received</div>
                <h3 className="mt-2 font-serif text-[22px]" style={{ color: "var(--ic-dark)" }}>We’ll reply.</h3>
                <p className="mt-3 text-[14.5px]" style={{ color: "var(--ic-muted)" }}>Usually within a week.</p>
                <button onClick={() => setSent(false)} className="ic-btn ic-btn-ghost mt-5">Write another</button>
              </div>
            ) : (
              <form onSubmit={submit} className="ic-card p-7 sm:p-8 grid gap-4" data-testid="contact-form">
                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField label="Your name" testId="contact-name"><input required className="ic-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} data-testid="contact-name" /></FormField>
                  <FormField label="Email" testId="contact-email"><input type="email" required className="ic-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} data-testid="contact-email" /></FormField>
                </div>
                <FormField label="Subject" testId="contact-subject"><input className="ic-input" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} data-testid="contact-subject" /></FormField>
                <FormField label="Message" testId="contact-message"><textarea required rows={6} className="ic-textarea" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} data-testid="contact-message" /></FormField>
                <button type="submit" disabled={loading} className="ic-btn ic-btn-primary w-full sm:w-auto" data-testid="contact-submit">{loading ? "Sending…" : "Send message"}</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

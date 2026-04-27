import React, { useState } from "react";
import { api } from "@/lib/api";
import { toast } from "sonner";
import FAQAccordion from "@/components/FAQAccordion";
import FormField from "@/components/FormField";

const TIERS = [
  {
    name: "Member",
    price: "300,000–500,000 VND",
    unit: "per month",
    blurb: "For anyone doing the work. Access to weekly circles, the library, and the coach marketplace at member rates.",
    bullets: [
      "Weekly peer circles",
      "Full library of practices",
      "Member-only journal",
      "Coach marketplace at member rate",
    ],
    cta: "Join waitlist",
    highlight: false,
  },
  {
    name: "Cohort member",
    price: "by invitation",
    unit: "· Summer 2026 intake",
    blurb: "A 12-week guided cohort, 30–40 people, one lead facilitator. Includes everything in Member plus 1:1 coaching and a capstone.",
    bullets: [
      "Everything in Member",
      "12 weeks, small cohort",
      "Three 1:1 coaching sessions",
      "Capstone review with a coach",
      "Alumni access after cohort",
    ],
    cta: "Apply to cohort",
    highlight: true,
  },
];

export default function Membership() {
  const [form, setForm] = useState({ name: "", email: "", motivation: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const r = await api.post("/forms/waitlist", { ...form, source: "membership-page" });
      toast.success(r.data.message || "You’re on the list.");
      setSent(true);
      setForm({ name: "", email: "", motivation: "" });
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div data-testid="page-membership">
      <section className="ic-hero-overlay" style={{ paddingTop: 96, paddingBottom: 48 }}>
        <div className="ic-container">
          <div className="eyebrow">Membership</div>
          <h1 className="mt-3 font-serif text-[40px] sm:text-[52px] lg:text-[60px] leading-[1.04] tracking-[-0.02em] max-w-[22ch]" style={{ color: "var(--ic-dark)" }}>
            A steady place to practice.
          </h1>
          <p className="mt-5 max-w-[60ch] text-[16.5px]" style={{ color: "var(--ic-muted)", lineHeight: 1.6 }}>
            Membership is built around the cohort. You don’t need to wait for the next intake to begin —
            you can start as a Member today and upgrade to a Cohort Member when doors open.
          </p>
        </div>
      </section>

      <section className="ic-section">
        <div className="ic-container grid md:grid-cols-2 gap-5">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className="relative rounded-[14px] p-8 lg:p-10"
              style={{
                background: t.highlight ? "var(--ic-dark)" : "var(--ic-surface)",
                color: t.highlight ? "var(--ic-primary-ink)" : "var(--ic-text)",
                border: t.highlight ? "1px solid var(--ic-dark)" : "1px solid var(--ic-border)",
              }}
              data-testid={`tier-${t.name.toLowerCase().replace(/\s/g, "-")}`}
            >
              <div className="eyebrow" style={{ color: t.highlight ? "rgba(250,250,247,0.7)" : undefined }}>{t.highlight ? "Cohort · Summer 2026" : "Open now"}</div>
              <h2 className="mt-3 font-serif text-[28px]" style={{ color: t.highlight ? "#FAFAF7" : "var(--ic-dark)" }}>{t.name}</h2>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-[22px] font-semibold">{t.price}</span>
                <span className="text-[13px] opacity-80">{t.unit}</span>
              </div>
              <p className="mt-4 text-[14.5px]" style={{ opacity: t.highlight ? 0.85 : 1, color: t.highlight ? "#FAFAF7" : "var(--ic-muted)" }}>{t.blurb}</p>
              <ul className="mt-5 space-y-2 text-[14.5px]">
                {t.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2">
                    <span style={{ color: t.highlight ? "#8CD7C1" : "var(--ic-primary)" }}>—</span>
                    <span style={{ opacity: t.highlight ? 0.92 : 1 }}>{b}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#join"
                className={`ic-btn mt-7 ${t.highlight ? "" : "ic-btn-primary"}`}
                style={t.highlight ? { background: "#FAFAF7", color: "var(--ic-dark)" } : {}}
                data-testid={`tier-cta-${t.name.toLowerCase().replace(/\s/g, "-")}`}
              >
                {t.cta}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="join" className="ic-section border-t" style={{ borderColor: "var(--ic-border)" }}>
        <div className="ic-container grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="eyebrow">Join the waitlist</div>
            <h2 className="mt-3 font-serif text-[28px] sm:text-[32px]" style={{ color: "var(--ic-dark)", lineHeight: 1.15 }}>
              We read every application ourselves.
            </h2>
            <p className="mt-4 text-[14.5px]" style={{ color: "var(--ic-muted)" }}>
              You’ll get the first cohort note when it’s ready, and a short reflection to help you decide
              whether we’re a fit for where you are right now.
            </p>
          </div>
          <div className="lg:col-span-7">
            {sent ? (
              <div className="ic-card p-8" data-testid="waitlist-success">
                <div className="eyebrow">Received</div>
                <h3 className="mt-2 font-serif text-[22px]" style={{ color: "var(--ic-dark)" }}>You’re on the list.</h3>
                <p className="mt-3 text-[14.5px]" style={{ color: "var(--ic-muted)" }}>
                  We’ll write when the first cohort note is ready. No spam in between.
                </p>
                <button onClick={() => setSent(false)} className="ic-btn ic-btn-ghost mt-5">Submit another</button>
              </div>
            ) : (
              <form onSubmit={submit} className="ic-card p-7 sm:p-8 grid gap-4" data-testid="waitlist-form">
                <FormField label="Your name" testId="waitlist-name">
                  <input className="ic-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} data-testid="waitlist-name" />
                </FormField>
                <FormField label="Email" helper="One email per person. No spam." testId="waitlist-email">
                  <input type="email" className="ic-input" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} data-testid="waitlist-email" />
                </FormField>
                <FormField label="Why now?" helper="A few sentences. Honest beats polished." testId="waitlist-motivation">
                  <textarea className="ic-textarea" rows={5} value={form.motivation} onChange={(e) => setForm({ ...form, motivation: e.target.value })} data-testid="waitlist-motivation" />
                </FormField>
                <div className="flex items-center gap-3">
                  <button type="submit" disabled={loading} className="ic-btn ic-btn-primary" data-testid="waitlist-submit">
                    {loading ? "Sending…" : "Join the waitlist"}
                  </button>
                  <span className="text-[12px]" style={{ color: "var(--ic-muted)" }}>We reply within 10 days.</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="ic-section" style={{ background: "var(--ic-bg)" }}>
        <div className="ic-container grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <div className="eyebrow">Membership FAQ</div>
            <h2 className="mt-2 font-serif text-[28px]" style={{ color: "var(--ic-dark)" }}>Quietly answered.</h2>
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion
              items={[
                { q: "Can I cancel any time?", a: "Yes. Membership is month-to-month; cancel from your account. Cohort seats are a 12-week commitment." },
                { q: "Do you offer need-based seats?", a: "Every cohort reserves a small number of need-based seats. You can note it in your application." },
                { q: "What if I join as Member first?", a: "Most people do. You’ll get the library, circles, and the journal right away. You can apply to a cohort when you’re ready." },
                { q: "Do you refund?", a: "We refund Cohort Member fees in full within the first week of the cohort, no questions asked." },
              ]}
              testId="membership-faq"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

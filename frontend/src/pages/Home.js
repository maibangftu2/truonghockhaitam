import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CompassSVG from "@/components/CompassSVG";
import PillarCard from "@/components/PillarCard";
import DualPathCard from "@/components/DualPathCard";
import QuoteBlock from "@/components/QuoteBlock";
import JournalCard from "@/components/JournalCard";
import FAQAccordion from "@/components/FAQAccordion";
import Reveal from "@/components/Reveal";
import { api } from "@/lib/api";
import { toast } from "sonner";

const PILLARS = [
  { key: "eq", title: "Emotional Intelligence", desc: "Read yourself. Read others. Choose your response.", bullets: ["Pattern-spotting under pressure", "Clean conversations with people you love"] },
  { key: "inner", title: "Inner Work", desc: "The patterns you can’t see are running your life.", bullets: ["Map the scripts you inherited", "Turn avoidance into practice"] },
  { key: "coach", title: "Coaching Practice", desc: "Be coached. Coach others. Both change you.", bullets: ["Listen first. Advise rarely.", "Ask the question under the question"] },
  { key: "craft", title: "Building Craft", desc: "Make something real with what you’ve learned.", bullets: ["Ship weekly. Review monthly.", "Find the work that will mean something in ten years"] },
];

const QUOTES = [
  { q: "I built the career my parents wanted. I don’t know what I want.", a: "Member, 26, marketing manager" },
  { q: "I’m successful on paper. Why do I feel hollow?", a: "Member, 29, software engineer" },
  { q: "I’m scared AI will make my work meaningless before I even start.", a: "Member, 22, design student" },
];

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [joinEmail, setJoinEmail] = useState("");
  const [joinName, setJoinName] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    api.get("/journal?limit=3").then((r) => setPosts(r.data || [])).catch(() => {});
  }, []);

  const quickJoin = async (e) => {
    e.preventDefault();
    if (!joinEmail) return;
    setSending(true);
    try {
      const r = await api.post("/forms/waitlist", {
        name: joinName || joinEmail.split("@")[0],
        email: joinEmail,
        motivation: "",
        source: "home-final-cta",
      });
      toast.success(r.data.message || "You’re on the list.");
      setJoinEmail("");
      setJoinName("");
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Could not submit. Try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div data-testid="page-home">
      {/* HERO */}
      <section className="relative overflow-hidden" style={{ minHeight: "min(88vh, 820px)" }}>
        <div className="absolute inset-0 ic-hero-overlay" aria-hidden="true" />
        <div className="absolute inset-0 ic-noise opacity-60" aria-hidden="true" />
        <div className="relative ic-container pt-24 lg:pt-32 pb-16 lg:pb-24 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <div className="eyebrow" data-testid="hero-eyebrow">Trường Học Khai Tâm · Inner Compass</div>
            <h1
              className="mt-5 font-serif text-[40px] sm:text-[52px] lg:text-[64px] leading-[1.02] tracking-[-0.02em]"
              style={{ color: "var(--ic-dark)" }}
              data-testid="hero-headline"
            >
              Find your inner compass.
              <br />
              Build your outer life.
            </h1>
            <p className="mt-6 max-w-[56ch] text-[16px] sm:text-[17px] leading-[1.6]" style={{ color: "var(--ic-muted)" }} data-testid="hero-sub">
              A community and coaching network for young adults learning to know themselves —
              and build something that matters in the new world.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/membership#join" className="ic-btn ic-btn-primary" data-testid="hero-cta-join">
                Join the community <ArrowRight size={16} />
              </Link>
              <Link to="/coaches#apply" className="ic-btn ic-btn-secondary" data-testid="hero-cta-coach">
                I’m a coach
              </Link>
            </div>
            <p className="mt-6 text-[13px]" style={{ color: "var(--ic-muted)" }} data-testid="hero-meta">
              Cohort 1 launching <span style={{ color: "var(--ic-dark)" }}>Summer 2026</span> · English · Online
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -inset-10 rounded-full" style={{ background: "radial-gradient(closest-side, rgba(225,245,238,0.55), transparent)" }} aria-hidden="true" />
              <CompassSVG size={380} />
            </div>
          </div>
        </div>
      </section>

      {/* WHY THIS EXISTS — editorial */}
      <section className="ic-section border-t" style={{ borderColor: "var(--ic-border)" }}>
        <div className="ic-container grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-3">
            <div className="eyebrow">Why this exists</div>
          </div>
          <Reveal className="lg:col-span-8 lg:col-start-5">
            <p className="font-serif text-[22px] sm:text-[26px] lg:text-[30px] leading-[1.35]" style={{ color: "var(--ic-text)" }} data-testid="why-statement">
              You’re between 18 and 30. The old playbook is broken. The new one isn’t written yet.
              We’re building it together — slowly, honestly, with people who care about who they become
              as much as what they achieve.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FOUR PILLARS */}
      <section className="ic-section" style={{ background: "var(--ic-bg)" }}>
        <div className="ic-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="eyebrow">The method</div>
              <h2 className="mt-2 text-[28px] sm:text-[32px] font-serif" style={{ color: "var(--ic-dark)", lineHeight: 1.15 }}>Four pillars. One practice.</h2>
            </div>
            <Link to="/method" className="ic-btn ic-btn-ghost" data-testid="pillars-learn-more">
              Read the method <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PILLARS.map((p, i) => (
              <Reveal key={p.key} delay={i * 60}>
                <PillarCard iconKey={p.key} title={p.title} desc={p.desc} bullets={p.bullets} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TWO WAYS IN */}
      <section className="ic-section border-t" style={{ borderColor: "var(--ic-border)" }}>
        <div className="ic-container">
          <div className="max-w-xl">
            <div className="eyebrow">Two ways in</div>
            <h2 className="mt-2 text-[28px] sm:text-[32px] font-serif" style={{ color: "var(--ic-dark)", lineHeight: 1.15 }}>
              Join as a member — or apply as a coach.
            </h2>
          </div>
          <div className="mt-8">
            <DualPathCard />
          </div>
        </div>
      </section>

      {/* GLIMPSE INSIDE */}
      <section className="ic-section" style={{ background: "var(--ic-subtle)" }}>
        <div className="ic-container">
          <div className="max-w-2xl">
            <div className="eyebrow">A glimpse inside</div>
            <h2 className="mt-2 text-[28px] sm:text-[32px] font-serif" style={{ color: "var(--ic-dark)", lineHeight: 1.15 }}>
              What members are working through.
            </h2>
            <p className="mt-3 text-[14px]" style={{ color: "var(--ic-muted)" }}>
              Composite quotes from our first intake conversations. We keep them anonymous on purpose.
            </p>
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {QUOTES.map((q, i) => (
              <Reveal key={i} delay={i * 80}>
                <QuoteBlock testId={`home-quote-${i}`} quote={q.q} attribution={`— ${q.a}`} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FROM THE JOURNAL */}
      {posts.length > 0 && (
        <section className="ic-section border-t" style={{ borderColor: "var(--ic-border)" }}>
          <div className="ic-container">
            <div className="flex items-end justify-between gap-4 flex-wrap">
              <div>
                <div className="eyebrow">From the journal</div>
                <h2 className="mt-2 text-[28px] sm:text-[32px] font-serif" style={{ color: "var(--ic-dark)", lineHeight: 1.15 }}>Notes for rereading.</h2>
              </div>
              <Link to="/journal" className="ic-btn ic-btn-ghost" data-testid="journal-see-all">
                See all <ArrowRight size={16} />
              </Link>
            </div>
            <div className="mt-8 grid md:grid-cols-3 gap-5">
              {posts.slice(0, 3).map((p) => (
                <JournalCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="ic-section" style={{ background: "var(--ic-bg)" }}>
        <div className="ic-container grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="eyebrow">FAQ</div>
            <h2 className="mt-2 text-[28px] sm:text-[32px] font-serif" style={{ color: "var(--ic-dark)", lineHeight: 1.15 }}>Clear answers. No hype.</h2>
            <p className="mt-4 text-[14px] max-w-[38ch]" style={{ color: "var(--ic-muted)" }}>
              Still have questions? <Link to="/about#contact" className="underline underline-offset-4">Write to us</Link>.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden" style={{ background: "var(--ic-dark)", color: "var(--ic-primary-ink)" }}>
        <div className="absolute inset-0 ic-noise opacity-20" aria-hidden="true" />
        <div className="relative ic-container ic-section grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-[32px] sm:text-[42px] lg:text-[52px] leading-[1.08] tracking-[-0.02em]">
              The work of becoming yourself doesn’t happen alone.
            </h2>
            <p className="mt-5 max-w-[52ch] text-[15px] opacity-80">
              Join the waitlist. You’ll get the first cohort note when it’s ready, and nothing else.
            </p>
            <p className="mt-2 text-[13px] opacity-70">Next intake opens Summer 2026.</p>
          </div>
          <form className="lg:col-span-5 flex flex-col gap-3" onSubmit={quickJoin} data-testid="home-final-form">
            <input
              type="text"
              className="ic-input"
              placeholder="Your name (optional)"
              value={joinName}
              onChange={(e) => setJoinName(e.target.value)}
              aria-label="Your name"
              style={{ background: "#0A3D33", borderColor: "rgba(255,255,255,0.12)", color: "var(--ic-primary-ink)" }}
              data-testid="home-final-name"
            />
            <input
              type="email"
              required
              className="ic-input"
              placeholder="you@example.com"
              value={joinEmail}
              onChange={(e) => setJoinEmail(e.target.value)}
              aria-label="Email"
              style={{ background: "#0A3D33", borderColor: "rgba(255,255,255,0.12)", color: "var(--ic-primary-ink)" }}
              data-testid="home-final-email"
            />
            <button type="submit" disabled={sending} className="ic-btn" style={{ background: "#FAFAF7", color: "var(--ic-dark)" }} data-testid="home-final-submit">
              {sending ? "Sending…" : "Join Inner Compass"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

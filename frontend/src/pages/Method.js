import React from "react";
import { Link } from "react-router-dom";
import PillarCard from "@/components/PillarCard";
import QuoteBlock from "@/components/QuoteBlock";
import { ArrowRight } from "lucide-react";

const PILLARS = [
  {
    key: "eq",
    title: "Emotional Intelligence",
    desc: "Read yourself. Read others. Choose your response.",
    body: "Before frameworks, before goals, there is attention. What are you feeling right now — actually? Where does it live in the body? Whose voice is narrating your choices? EQ is the practice of answering these questions with less flinching, week after week.",
    practices: [
      "A five-minute check-in at the top of every meeting you care about.",
      "A weekly map of the three moments you wish had gone differently.",
      "A conversation you’ve been avoiding, written before it’s spoken.",
    ],
    question: "What have you felt today that you would rather not have felt?",
  },
  {
    key: "inner",
    title: "Inner Work",
    desc: "The patterns you can’t see are running your life.",
    body: "Most of what we do, we do on script. The script is old, inherited, and mostly invisible. Inner work is the slow business of noticing the script, asking who wrote it, and deciding whether you want to keep reading from it.",
    practices: [
      "Write the line your parents repeated. Then write the one you repeat to yourself.",
      "Map three moments of avoidance. Name what each one protects.",
      "Sit for fifteen minutes without input. Write what arrives.",
    ],
    question: "Whose approval are you still rehearsing for?",
  },
  {
    key: "coach",
    title: "Coaching Practice",
    desc: "Be coached. Coach others. Both change you.",
    body: "Coaching is not advice. It’s the discipline of holding a question long enough that another person can meet themselves in it. We teach it because it is the shortest route we know from knowing things to living them.",
    practices: [
      "Ask one question. Wait thirty seconds. Ask another.",
      "Reflect back the sentence under the sentence.",
      "Refuse to advise for one week. Watch what changes.",
    ],
    question: "What would you hear if you stopped talking for a week?",
  },
  {
    key: "craft",
    title: "Building Craft",
    desc: "Make something real with what you’ve learned.",
    body: "Inner work without craft becomes navel-gazing. Craft without inner work becomes burnout. The fourth pillar is where the compass points outward: the project, the business, the essay, the role that will mean something in ten years.",
    practices: [
      "Ship a small piece every week. Small is the point.",
      "Review monthly with a peer who will tell the truth.",
      "Write what success looks like in five years — in four sentences.",
    ],
    question: "What will the next ten years compound into, if you keep going?",
  },
];

export default function Method() {
  return (
    <div data-testid="page-method">
      <section className="relative overflow-hidden ic-hero-overlay" style={{ paddingTop: 88, paddingBottom: 64 }}>
        <div className="ic-container grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <div className="eyebrow">Method</div>
            <h1 className="mt-3 font-serif text-[40px] sm:text-[52px] lg:text-[60px] leading-[1.04] tracking-[-0.02em]" style={{ color: "var(--ic-dark)" }}>
              Simple on purpose.
            </h1>
            <p className="mt-5 max-w-[60ch] text-[17px]" style={{ color: "var(--ic-muted)", lineHeight: 1.6 }}>
              Four pillars. One practice. You’ll walk the same loop — notice, name, choose, build —
              a thousand times. The method is not clever. It is returnable.
            </p>
          </div>
        </div>
      </section>

      <section className="ic-section border-t" style={{ borderColor: "var(--ic-border)" }}>
        <div className="ic-container space-y-16 lg:space-y-24">
          {PILLARS.map((p, i) => (
            <article key={p.key} className="grid lg:grid-cols-12 gap-10" data-testid={`method-pillar-${p.key}`}>
              <div className="lg:col-span-4">
                <div className="eyebrow">Pillar {String(i + 1).padStart(2, "0")}</div>
                <h2 className="mt-3 text-[28px] sm:text-[32px] font-serif" style={{ color: "var(--ic-dark)", lineHeight: 1.12 }}>{p.title}</h2>
                <p className="mt-3 text-[14.5px]" style={{ color: "var(--ic-muted)" }}>{p.desc}</p>
              </div>
              <div className="lg:col-span-8 space-y-6">
                <p className="font-serif text-[18px] leading-[1.65]" style={{ color: "var(--ic-text)" }}>
                  {p.body}
                </p>
                <div>
                  <div className="eyebrow">Core practices</div>
                  <ul className="mt-3 space-y-2 text-[14.5px]">
                    {p.practices.map((pr, j) => (
                      <li key={j} className="flex gap-3">
                        <span style={{ color: "var(--ic-primary)" }}>0{j + 1}</span>
                        <span>{pr}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <QuoteBlock testId={`method-q-${p.key}`} quote={p.question} attribution="— A prompt from this pillar" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="ic-section" style={{ background: "var(--ic-subtle)" }}>
        <div className="ic-container max-w-3xl">
          <div className="eyebrow">How they fit</div>
          <h2 className="mt-3 text-[28px] sm:text-[32px] font-serif" style={{ color: "var(--ic-dark)" }}>
            Notice → Name → Choose → Practice.
          </h2>
          <p className="mt-4 text-[15.5px] font-serif" style={{ color: "var(--ic-text)", lineHeight: 1.7 }}>
            EQ is where you notice. Inner Work is where you name. Coaching is where you choose —
            with another human as witness. Craft is where you practice in public, on real work.
            Four pillars. One loop. You’ll come back to it every week of the cohort.
          </p>
          <div className="mt-8 flex gap-3 flex-wrap">
            <Link to="/membership#join" className="ic-btn ic-btn-primary" data-testid="method-cta-join">Join the community <ArrowRight size={16} /></Link>
            <Link to="/coaches" className="ic-btn ic-btn-secondary" data-testid="method-cta-coaches">Meet the coaches</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CompassMark } from "@/components/CompassSVG";
import { api } from "@/lib/api";
import { toast } from "sonner";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const subscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      const r = await api.post("/forms/newsletter", { email, source: "footer" });
      toast.success(r.data.message || "Subscribed.");
      setEmail("");
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="mt-12 border-t" style={{ borderColor: "var(--ic-border)" }} data-testid="footer">
      <div className="ic-container py-14 lg:py-20 grid gap-10 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2">
            <CompassMark size={22} />
            <div className="leading-none">
              <div className="text-[14px] font-semibold" style={{ color: "var(--ic-dark)" }}>Trường Học Khai Tâm</div>
              <div className="text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--ic-muted)" }}>Inner Compass</div>
            </div>
          </div>
          <p className="mt-4 text-[14px] max-w-[28ch]" style={{ color: "var(--ic-muted)" }}>
            A school for inner work and outer craft. Quiet structure for people who read, reflect, and ship.
          </p>
        </div>

        <div>
          <div className="eyebrow">Pages</div>
          <ul className="mt-4 space-y-2 text-[14px]">
            <li><Link to="/method" className="hover:underline">Method</Link></li>
            <li><Link to="/membership" className="hover:underline">Membership</Link></li>
            <li><Link to="/coaches" className="hover:underline">Coaches</Link></li>
            <li><Link to="/journal" className="hover:underline">Journal</Link></li>
            <li><Link to="/about" className="hover:underline">About</Link></li>
          </ul>
        </div>

        <div>
          <div className="eyebrow">Get in touch</div>
          <ul className="mt-4 space-y-2 text-[14px]">
            <li><Link to="/about#contact" className="hover:underline">Contact</Link></li>
            <li><Link to="/coaches#apply" className="hover:underline">Apply as coach</Link></li>
            <li><Link to="/membership#join" className="hover:underline">Join waitlist</Link></li>
            <li><Link to="/admin/login" className="hover:underline" data-testid="footer-admin-link">Admin</Link></li>
          </ul>
        </div>

        <div>
          <div className="eyebrow">Journal</div>
          <p className="mt-4 text-[14px]" style={{ color: "var(--ic-muted)" }}>
            Essays land every other Sunday. No spam.
          </p>
          <form onSubmit={subscribe} className="mt-4 flex flex-col gap-2" data-testid="footer-newsletter-form">
            <input
              type="email"
              required
              className="ic-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email"
              data-testid="footer-newsletter-email"
            />
            <button type="submit" disabled={loading} className="ic-btn ic-btn-primary" data-testid="footer-newsletter-submit">
              {loading ? "Subscribing…" : "Subscribe"}
            </button>
          </form>
        </div>
      </div>

      <div className="ic-container pb-10 pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px]" style={{ color: "var(--ic-muted)" }}>
        <span>© {new Date().getFullYear()} Trường Học Khai Tâm · Inner Compass</span>
        <span>Education, not therapy or medical advice.</span>
      </div>
    </footer>
  );
}

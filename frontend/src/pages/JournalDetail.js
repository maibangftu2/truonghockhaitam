import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { api } from "@/lib/api";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";

const KIND_LABEL = { essay: "Essay", podcast: "Podcast", note: "Note" };

export default function JournalDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.get(`/journal/${slug}`).then((r) => setPost(r.data)).catch(() => setPost(null)).finally(() => setLoading(false));
  }, [slug]);

  const subscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribing(true);
    try {
      const r = await api.post("/forms/newsletter", { email, source: `journal:${slug}` });
      toast.success(r.data.message || "Subscribed.");
      setEmail("");
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Could not subscribe.");
    } finally {
      setSubscribing(false);
    }
  };

  if (loading) return <div className="ic-container py-20" data-testid="journal-detail-loading">Loading…</div>;
  if (!post) return (
    <div className="ic-container py-20" data-testid="journal-detail-notfound">
      <div className="eyebrow">Not found</div>
      <h1 className="mt-3 font-serif text-[30px]" style={{ color: "var(--ic-dark)" }}>We couldn’t find that entry.</h1>
      <button onClick={() => navigate("/journal")} className="ic-btn ic-btn-ghost mt-5"><ArrowLeft size={16} /> Back to journal</button>
    </div>
  );

  return (
    <article className="pt-16 pb-24" data-testid="page-journal-detail">
      <div className="ic-container max-w-[780px]">
        <Link to="/journal" className="inline-flex items-center gap-2 text-[13px] font-medium" style={{ color: "var(--ic-muted)" }} data-testid="journal-back-link">
          <ArrowLeft size={14} /> Back to Journal
        </Link>
        <div className="mt-8 eyebrow" data-testid="journal-kind">
          <span style={{ color: "var(--ic-primary)" }}>{KIND_LABEL[post.kind] || post.kind}</span>
          <span aria-hidden className="mx-2">·</span>
          <span>{post.read_minutes} min read</span>
        </div>
        <h1 className="mt-3 font-serif text-[36px] sm:text-[46px] leading-[1.08] tracking-[-0.02em]" style={{ color: "var(--ic-dark)" }} data-testid="journal-title">
          {post.title}
        </h1>
        {post.excerpt && (
          <p className="mt-5 font-serif text-[19px]" style={{ color: "var(--ic-muted)", lineHeight: 1.6 }}>{post.excerpt}</p>
        )}
        <div className="mt-6 flex items-center gap-3 text-[12.5px]" style={{ color: "var(--ic-muted)" }}>
          <span>By {post.author}</span>
          <span aria-hidden>·</span>
          <span>{new Date(post.created_at).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })}</span>
        </div>

        <div className="mt-10 ic-prose" data-testid="journal-body">
          {post.body.split(/\n\n+/).map((para, i) => <p key={i}>{para}</p>)}
        </div>

        <div className="mt-16 rounded-[14px] p-7 sm:p-8" style={{ background: "var(--ic-subtle)" }}>
          <div className="eyebrow">Subscribe</div>
          <h3 className="mt-2 font-serif text-[22px]" style={{ color: "var(--ic-dark)" }}>
            If you want the next essay.
          </h3>
          <p className="mt-2 text-[14px]" style={{ color: "var(--ic-muted)" }}>
            Essays land every other Sunday. No spam, no drip funnels.
          </p>
          <form onSubmit={subscribe} className="mt-4 flex flex-col sm:flex-row gap-2" data-testid="journal-subscribe-form">
            <input
              type="email"
              required
              className="ic-input flex-1"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              data-testid="journal-subscribe-email"
            />
            <button type="submit" disabled={subscribing} className="ic-btn ic-btn-primary" data-testid="journal-subscribe-submit">{subscribing ? "…" : "Subscribe"}</button>
          </form>
        </div>
      </div>
    </article>
  );
}

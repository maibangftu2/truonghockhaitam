import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "@/lib/api";
import { setAuth, isAuthed } from "@/lib/auth";
import { toast } from "sonner";
import { CompassMark } from "@/components/CompassSVG";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  React.useEffect(() => { if (isAuthed()) navigate("/admin", { replace: true }); }, [navigate]);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const r = await api.post("/admin/login", { email, password });
      setAuth(r.data.token, r.data.user);
      toast.success("Welcome back.");
      navigate("/admin", { replace: true });
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid place-items-center ic-hero-overlay px-4" data-testid="page-admin-login">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center gap-2 justify-center">
          <CompassMark size={22} />
          <span className="text-[14px] font-semibold" style={{ color: "var(--ic-dark)" }}>Trường Học Khai Tâm</span>
        </Link>
        <div className="ic-card p-8 mt-6">
          <div className="eyebrow">Admin login</div>
          <h1 className="mt-2 font-serif text-[26px]" style={{ color: "var(--ic-dark)" }}>Use your school account.</h1>
          <form onSubmit={submit} className="mt-6 grid gap-4" data-testid="admin-login-form">
            <label className="grid gap-1.5">
              <span className="text-[13px] font-medium">Email</span>
              <input type="email" required className="ic-input" value={email} onChange={(e) => setEmail(e.target.value)} data-testid="admin-login-email" />
            </label>
            <label className="grid gap-1.5">
              <span className="text-[13px] font-medium">Password</span>
              <input type="password" required className="ic-input" value={password} onChange={(e) => setPassword(e.target.value)} data-testid="admin-login-password" />
            </label>
            <button type="submit" disabled={loading} className="ic-btn ic-btn-primary w-full" data-testid="admin-login-submit">{loading ? "Signing in…" : "Sign in"}</button>
          </form>
          <p className="mt-6 text-[12px]" style={{ color: "var(--ic-muted)" }}>
            Back to <Link to="/" className="underline">home</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

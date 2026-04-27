import React, { useState } from "react";
import { Outlet, NavLink, Link, useNavigate } from "react-router-dom";
import { CompassMark } from "@/components/CompassSVG";
import { clearAuth, getUser } from "@/lib/auth";
import { Menu, X, LogOut, LayoutDashboard, Inbox, BookOpen, Users } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet";

const NAV = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/inbox/waitlist", label: "Waitlist", icon: Inbox },
  { to: "/admin/inbox/coach-applications", label: "Coach applications", icon: Inbox },
  { to: "/admin/inbox/contact", label: "Contact", icon: Inbox },
  { to: "/admin/inbox/newsletter", label: "Newsletter", icon: Inbox },
  { to: "/admin/journal", label: "Journal CMS", icon: BookOpen },
  { to: "/admin/coaches", label: "Coach management", icon: Users },
];

function SidebarLinks({ onNav }) {
  return (
    <nav className="flex flex-col gap-0.5" aria-label="Admin">
      {NAV.map((n) => (
        <NavLink
          key={n.to}
          to={n.to}
          end={n.end}
          onClick={onNav}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-[14px] transition-colors ${
              isActive ? "bg-[color:var(--ic-subtle)] text-[color:var(--ic-dark)] font-medium" : "text-[color:var(--ic-muted)] hover:text-[color:var(--ic-text)] hover:bg-[rgba(225,245,238,0.5)]"
            }`
          }
          data-testid={`admin-nav-${n.label.toLowerCase().replace(/\s/g, "-")}`}
        >
          <n.icon size={16} />
          <span>{n.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

export default function AdminLayout() {
  const user = getUser();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const logout = () => {
    clearAuth();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[color:var(--ic-bg)]" data-testid="admin-layout">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b" style={{ borderColor: "var(--ic-border)" }}>
        <div className="px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="lg:hidden">
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                  <button className="ic-btn ic-btn-ghost px-2" aria-label="Open admin menu" data-testid="admin-menu-toggle">
                    {open ? <X size={18} /> : <Menu size={18} />}
                  </button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[80%] sm:w-[320px] bg-white">
                  <SheetHeader>
                    <SheetTitle className="flex items-center gap-2 text-left"><CompassMark size={20} /> Admin</SheetTitle>
                  </SheetHeader>
                  <div className="mt-4"><SidebarLinks onNav={() => setOpen(false)} /></div>
                </SheetContent>
              </Sheet>
            </div>
            <Link to="/admin" className="flex items-center gap-2">
              <CompassMark size={20} />
              <span className="text-[14px] font-semibold" style={{ color: "var(--ic-dark)" }}>Inner Compass</span>
              <span className="text-[11px] uppercase tracking-[0.2em] hidden sm:inline" style={{ color: "var(--ic-muted)" }}>Admin</span>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" className="text-[13px] hidden sm:inline" style={{ color: "var(--ic-muted)" }}>View site</Link>
            <span className="text-[13px] hidden md:inline" style={{ color: "var(--ic-muted)" }}>{user?.email}</span>
            <button onClick={logout} className="ic-btn ic-btn-ghost" data-testid="admin-logout"><LogOut size={14} /> Logout</button>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-0">
        <aside className="hidden lg:block border-r h-[calc(100vh-56px)] sticky top-14" style={{ borderColor: "var(--ic-border)" }}>
          <div className="p-3"><SidebarLinks /></div>
        </aside>
        <main className="px-4 sm:px-6 lg:px-8 py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

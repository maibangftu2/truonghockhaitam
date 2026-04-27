import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { CompassMark } from "@/components/CompassSVG";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet";

const links = [
  { to: "/method", label: "Method" },
  { to: "/membership", label: "Membership" },
  { to: "/coaches", label: "Coaches" },
  { to: "/journal", label: "Journal" },
  { to: "/about", label: "About" },
];

export default function StickyNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  const elevated = scrolled || !isHome;

  return (
    <header
      data-testid="sticky-nav"
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        elevated
          ? "bg-white/92 backdrop-blur supports-[backdrop-filter]:bg-white/75 border-b shadow-[0_1px_2px_rgba(8,80,65,0.08)]"
          : "bg-transparent"
      }`}
      style={elevated ? { borderColor: "var(--ic-border)" } : {}}
    >
      <div className="ic-container flex items-center justify-between" style={{ height: 72 }}>
        <Link to="/" className="flex items-center gap-3" data-testid="nav-logo-link">
          <CompassMark size={26} />
          <div className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold" style={{ color: "var(--ic-dark)" }}>Trường Học Khai Tâm</span>
            <span className="text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--ic-muted)" }}>Inner Compass</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              data-testid={`nav-link-${l.label.toLowerCase()}`}
              className={({ isActive }) =>
                `text-[14px] transition-colors ${
                  isActive ? "text-[color:var(--ic-text)] ic-link-underline" : "text-[color:var(--ic-muted)] hover:text-[color:var(--ic-text)]"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link to="/coaches#apply" className="ic-btn ic-btn-secondary" data-testid="nav-cta-coach">I’m a coach</Link>
          <Link to="/membership#join" className="ic-btn ic-btn-primary" data-testid="nav-cta-join">Join the community</Link>
        </div>

        {/* Mobile */}
        <div className="lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button aria-label="Open menu" className="ic-btn ic-btn-ghost px-2" data-testid="nav-menu-toggle">
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[84%] sm:w-[380px] bg-white">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2 text-left">
                  <CompassMark size={22} />
                  <span>Trường Học Khai Tâm</span>
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-1">
                {links.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    data-testid={`nav-mobile-${l.label.toLowerCase()}`}
                    className={({ isActive }) =>
                      `py-3 px-2 rounded-md text-[15px] ${isActive ? "bg-[rgba(225,245,238,0.6)] text-[color:var(--ic-dark)]" : "text-[color:var(--ic-text)]"}`
                    }
                  >
                    {l.label}
                  </NavLink>
                ))}
                <div className="mt-4 flex flex-col gap-2">
                  <Link to="/coaches#apply" className="ic-btn ic-btn-secondary w-full">I’m a coach</Link>
                  <Link to="/membership#join" className="ic-btn ic-btn-primary w-full">Join the community</Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

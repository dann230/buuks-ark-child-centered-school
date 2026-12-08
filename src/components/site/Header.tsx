import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { NAV, SCHOOL } from "@/lib/site";
import { Logo } from "./Logo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  const solid = scrolled || open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? "bg-background/95 shadow-soft backdrop-blur-md" : "bg-transparent"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <Link to="/" aria-label="Buuk's Ark School home"><Logo light={!solid} /></Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${solid ? "text-foreground hover:bg-secondary" : "text-primary-foreground/90 hover:bg-primary-foreground/10"}`}
              activeProps={{ className: solid ? "!text-primary bg-secondary" : "!text-primary-foreground bg-primary-foreground/15" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a href={`tel:${SCHOOL.phoneTel}`} className={`flex items-center gap-2 text-sm ${solid ? "text-muted-foreground" : "text-primary-foreground/80"}`}><Phone className="h-4 w-4" />Call</a>
          <Link to="/admissions" className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5">Apply Now</Link>
        </div>
        <button className={`lg:hidden ${solid ? "text-foreground" : "text-primary-foreground"}`} onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-6 pb-6 lg:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="block border-b border-border py-4 font-display text-2xl text-foreground">{n.label}</Link>
          ))}
          <Link to="/admissions" className="mt-6 block rounded-full bg-primary py-3.5 text-center font-semibold text-primary-foreground">Apply for Admission</Link>
        </nav>
      )}
    </header>
  );
}

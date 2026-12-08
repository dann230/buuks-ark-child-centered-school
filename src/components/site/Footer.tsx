import { Link } from "@tanstack/react-router";
import { MapPin, Phone, MessageCircle } from "lucide-react";
import { NAV, SCHOOL } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-forest-deep text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-6 max-w-sm font-display text-2xl italic text-primary-foreground/90">“{SCHOOL.philosophy}”</p>
          <p className="mt-4 max-w-sm text-sm text-primary-foreground/60">A private nursery and primary school in Ajah, Lagos, serving families across Ajah, Lekki and Ikota.</p>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Explore</h3>
          <ul className="mt-5 space-y-2.5">
            {NAV.map((n) => <li key={n.to}><Link to={n.to} className="text-primary-foreground/75 hover:text-primary-foreground">{n.label}</Link></li>)}
            <li><Link to="/admissions" className="text-primary-foreground/75 hover:text-primary-foreground">Admissions</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Visit us</h3>
          <ul className="mt-5 space-y-4 text-primary-foreground/75">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" /><a href={SCHOOL.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-primary-foreground">{SCHOOL.address}</a></li>
            <li className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-accent" /><a href={`tel:${SCHOOL.phoneTel}`} className="hover:text-primary-foreground">{SCHOOL.phoneDisplay}</a></li>
            <li className="flex gap-3"><MessageCircle className="h-5 w-5 shrink-0 text-accent" /><a href={`https://wa.me/${SCHOOL.whatsapp}`} target="_blank" rel="noreferrer" className="hover:text-primary-foreground">Chat on WhatsApp</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-6 text-center text-xs text-primary-foreground/50">© {new Date().getFullYear()} {SCHOOL.name}. All rights reserved.</div>
    </footer>
  );
}

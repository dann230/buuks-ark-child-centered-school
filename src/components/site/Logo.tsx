export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="24" className="fill-primary" />
      <path d="M10 29h28l-4 7H14z" className="fill-accent" />
      <path d="M24 10v17M24 12l9 11h-9z" className="fill-primary-foreground stroke-primary-foreground" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M24 15l-7 9h7" className="fill-primary-foreground/70" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark />
      <span className="leading-none">
        <span className={`block font-display text-xl font-semibold ${light ? "text-primary-foreground" : "text-primary"}`}>Buuk's Ark</span>
        <span className={`block text-[10px] uppercase tracking-[0.28em] ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`}>School · Ajah</span>
      </span>
    </span>
  );
}

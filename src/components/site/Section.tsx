import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary"><span className="h-px w-8 bg-accent" />{children}</p>;
}

export function SectionHeading({ eyebrow, title, intro, center = false }: { eyebrow: string; title: ReactNode; intro?: ReactNode; center?: boolean }) {
  return (
    <Reveal className={`max-w-2xl ${center ? "mx-auto text-center [&_p:first-child]:justify-center" : ""}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-4xl leading-tight text-foreground md:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{intro}</p>}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, intro, image }: { eyebrow: string; title: ReactNode; intro: ReactNode; image: string }) {
  return (
    <section className="relative overflow-hidden bg-forest-deep pt-36 pb-20 text-primary-foreground md:pt-44 md:pb-28">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" fetchPriority="high" />
      <div className="absolute inset-0 bg-linear-to-t from-forest-deep via-forest-deep/70 to-transparent" />
      <div className="relative mx-auto max-w-6xl px-6 animate-rise">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
        <h1 className="max-w-3xl text-5xl leading-[1.05] md:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-primary-foreground/80">{intro}</p>
      </div>
    </section>
  );
}

/** Clearly marked spot for information the school must supply or confirm. */
export function Placeholder({ children }: { children: ReactNode }) {
  return <span className="inline-block rounded-md border border-dashed border-accent bg-accent/15 px-2 py-0.5 text-sm text-accent-foreground">{children}</span>;
}

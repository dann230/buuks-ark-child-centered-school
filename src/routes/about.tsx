import { createFileRoute } from "@tanstack/react-router";
import { UserRound } from "lucide-react";
import { IMG } from "@/lib/images";
import { SCHOOL } from "@/lib/site";
import { PageHero, SectionHeading, Placeholder } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";

const title = "About Us | Buuk's Ark School, Ajah Lagos";
const desc = "Learn about Buuk's Ark School's child-centred philosophy, vision, mission and educational approach in Ajah, Lagos.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [{ title }, { name: "description", content: desc }, { property: "og:title", content: title }, { property: "og:description", content: desc }, { property: "og:type", content: "website" }, { property: "og:url", content: "/about" }, { name: "twitter:card", content: "summary_large_image" }],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const approach = [
  { t: "Learning through discovery", d: "Children ask questions, investigate and make things — knowledge sticks when it is explored, not just memorised." },
  { t: "Every child, individually", d: "Teachers observe each child closely and adapt their support, challenge and pace." },
  { t: "Character alongside academics", d: "Honesty, kindness, respect and responsibility are taught and modelled every day." },
  { t: "Partnership with parents", d: "We keep families informed and involved, because children thrive when home and school work together." },
];

const team = ["Head of School", "Head of Early Years", "Head of Primary", "Admissions Lead"];

function About() {
  return (
    <>
      <PageHero eyebrow="About us" title={<>A school built around <em className="text-accent">the child</em></>} intro="Buuk's Ark School is a private nursery and primary school in Royal View Estate, Ajah, Lagos — a warm, ordered and joyful place to begin a lifetime of learning." image={IMG.primary} />

      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-28 md:grid-cols-2">
        <Reveal><img src={IMG.nursery} alt="Nursery children learning with their teacher" loading="lazy" className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-soft" /></Reveal>
        <div>
          <SectionHeading eyebrow="Our philosophy" title={<>“{SCHOOL.philosophy}”</>} />
          <Reveal className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>This simple question is the compass for everything we do. It guides how we plan lessons, how we arrange our classrooms, how we choose activities and how we respond when a child is struggling or soaring.</p>
            <p>It keeps us honest: not what is easiest, not what is fashionable, but what will genuinely help each child grow into a confident, capable and kind young person.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-2">
          <Reveal className="rounded-[2rem] bg-card p-10 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Our vision</p>
            <p className="mt-5 font-display text-2xl leading-snug">To raise confident, curious and morally grounded children who lead with excellence and compassion.</p>
          </Reveal>
          <Reveal delay={120} className="rounded-[2rem] bg-primary p-10 text-primary-foreground shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Our mission</p>
            <p className="mt-5 font-display text-2xl leading-snug">To provide a safe, supportive, child-centred environment where every child's potential is discovered, nurtured and celebrated.</p>
          </Reveal>
        </div>
        <p className="mx-auto mt-6 max-w-6xl px-6 text-sm text-muted-foreground"><Placeholder>To confirm</Placeholder> Vision and mission wording to be confirmed by the school.</p>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28">
        <SectionHeading eyebrow="Educational approach" title="How we help children flourish" intro="Our commitment is to the whole child — intellectual, social, emotional, physical and moral development, together." />
        <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-border bg-border md:grid-cols-2">
          {approach.map((a, i) => (
            <div key={a.t} className="bg-card p-10">
              <span className="font-display text-5xl text-accent">0{i + 1}</span>
              <h3 className="mt-4 text-2xl">{a.t}</h3>
              <p className="mt-3 text-muted-foreground">{a.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Leadership & teaching team" title="The people who care for your child" intro="Our dedicated leaders and teachers bring warmth, expertise and high expectations to every classroom." />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((role) => (
              <div key={role} className="rounded-[1.75rem] border border-dashed border-accent bg-card p-6 text-center">
                <div className="mx-auto flex aspect-square w-full items-center justify-center rounded-2xl bg-muted"><UserRound className="h-16 w-16 text-muted-foreground/50" /></div>
                <p className="mt-5 font-display text-xl">Name to be confirmed</p>
                <p className="text-sm text-primary">{role}</p>
                <p className="mt-2 text-xs text-muted-foreground">Photo, name and qualifications to be supplied by the school.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

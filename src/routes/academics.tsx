import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Brain, Users, HeartHandshake, Palette } from "lucide-react";
import { IMG } from "@/lib/images";
import { PageHero, SectionHeading, Placeholder } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
export const Route = createFileRoute("/academics")({
  head: () => ({
    meta: [{ title: "Academics | Nursery & Primary Education in Ajah, Lagos — Buuk's Ark School" }, { name: "description", content: "Early years, nursery, primary and after-school programmes at Buuk's Ark School, Ajah — supporting intellectual, social, emotional and creative development." }, { property: "og:title", content: "Academics | Nursery & Primary Education in Ajah, Lagos — Buuk's Ark School" }, { property: "og:description", content: "Early years, nursery, primary and after-school programmes at Buuk's Ark School, Ajah — supporting intellectual, social, emotional and creative development." }, { property: "og:type", content: "website" }, { property: "og:url", content: "/academics" }, { name: "twitter:card", content: "summary_large_image" }],
    links: [{ rel: "canonical", href: "/academics" }],
  }),
  component: Page,
});

const stages = [
  { id: "early-years", img: IMG.nursery, title: "Early Years Education", tag: "First steps", text: "Our youngest learners settle into a gentle, secure routine full of songs, stories, sensory play and outdoor time. Teachers focus on communication, early independence and the joy of discovery.", points: ["Language and communication", "Fine and gross motor skills", "Social play and sharing", "Self-care and independence"] },
  { id: "nursery", img: IMG.art, title: "Nursery Education", tag: "Growing curiosity", text: "Structured play becomes purposeful learning. Children begin phonics, early number work and simple science through hands-on activities, while building friendships and confidence.", points: ["Phonics and early reading", "Number sense and patterns", "Creative arts and music", "Exploring the world around us"] },
  { id: "primary", img: IMG.primary, title: "Primary Education", tag: "Strong foundations", text: "A broad, balanced curriculum builds firm foundations in English, Mathematics and Science, alongside social studies, ICT, languages, creative arts and physical education.", points: ["English language and literacy", "Mathematics and reasoning", "Basic science and technology", "ICT, languages and civic values"] },
  { id: "after-school", img: IMG.afterschool, title: "After-School Programme", tag: "Extended care", text: "A calm, supervised extension to the school day with homework support, reading time and enrichment activities — helpful for working parents.", points: ["Supervised homework support", "Reading and quiet study", "Creative and play activities", "Safe, caring supervision"] },
];

const dev = [
  { icon: Brain, t: "Intellectual", d: "Curiosity, reasoning and a love of reading." },
  { icon: Users, t: "Social", d: "Cooperation, communication and leadership." },
  { icon: HeartHandshake, t: "Emotional", d: "Self-confidence, resilience and empathy." },
  { icon: Palette, t: "Creative", d: "Imagination expressed through art, music and play." },
];

function Page() {
  return (
    <>
      <PageHero eyebrow="Academics" title={<>Learning that grows <em className="text-accent">with your child</em></>} intro="From early years to the end of primary, each stage builds thoughtfully on the last." image={IMG.library} />
      <nav className="sticky top-[72px] z-30 border-b border-border bg-background/95 backdrop-blur-md" aria-label="Programmes">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-3">
          {stages.map((s) => <a key={s.id} href={`#${s.id}`} className="shrink-0 rounded-full px-4 py-2 text-sm font-medium hover:bg-secondary">{s.title}</a>)}
        </div>
      </nav>
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-[1.5rem] border border-dashed border-accent bg-accent/10 p-6 text-sm text-muted-foreground">
          <Placeholder>To confirm</Placeholder> <strong className="text-foreground">Curriculum:</strong> the school is listed as following the Nigerian curriculum; one directory also mentions a British/Nigerian blend. The official curriculum will be stated here once confirmed by the school.
        </div>
      </section>
      {stages.map((s, i) => (
        <section key={s.id} id={s.id} className="scroll-mt-36 mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 md:grid-cols-2">
          <Reveal className={i % 2 ? "md:order-2" : ""}><img src={s.img} alt={s.title} loading="lazy" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft" /></Reveal>
          <Reveal delay={120}>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">{s.tag}</p>
            <h2 className="mt-3 text-4xl md:text-5xl">{s.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{s.text}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {s.points.map((p) => <li key={p} className="flex items-center gap-3 rounded-xl bg-secondary px-4 py-3 text-sm"><span className="h-2 w-2 shrink-0 rounded-full bg-accent" />{p}</li>)}
            </ul>
          </Reveal>
        </section>
      ))}
      <section className="bg-forest-deep py-24 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="max-w-2xl text-4xl md:text-5xl">Developing the whole child</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dev.map((d) => (
              <div key={d.t} className="rounded-[1.5rem] bg-primary-foreground/5 p-8">
                <d.icon className="h-8 w-8 text-accent" />
                <h3 className="mt-5 text-2xl">{d.t}</h3>
                <p className="mt-2 text-primary-foreground/70">{d.d}</p>
              </div>
            ))}
          </div>
          <Link to="/admissions" className="mt-12 inline-flex items-center gap-2 font-semibold text-accent">Enquire about a place <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

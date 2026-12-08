import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart, Leaf, BookOpen, Palette, Monitor, Sparkles } from "lucide-react";
import { IMG } from "@/lib/images";
import { SCHOOL } from "@/lib/site";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionHeading } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";

const title = "Buuk's Ark School | Best Nursery & Primary School in Ajah, Lagos";
const desc = "Child-centred nursery and primary education in Royal View Estate, Ajah, Lagos — close to Lekki and Ikota. Discover our learning environment and apply for admission.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title }, { name: "description", content: desc },
      { property: "og:title", content: title }, { property: "og:description", content: desc },
      { property: "og:type", content: "website" }, { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const programmes = [
  { img: IMG.nursery, title: "Early Years & Nursery", text: "Play-rich, nurturing first steps where curiosity, language and confidence grow naturally." },
  { img: IMG.primary, title: "Primary Education", text: "A strong academic foundation in literacy, numeracy, science and the wider world." },
  { img: IMG.afterschool, title: "After-School Care", text: "A calm, supervised space for homework support, reading and creative play." },
];

const reasons = [
  { icon: Heart, title: "Child-centred education", text: "Every decision begins with one question: what is best for the child?" },
  { icon: Leaf, title: "A dedicated environment", text: "Safe, warm and orderly spaces designed for focus, play and growth." },
  { icon: BookOpen, title: "Academic development", text: "Strong foundations in reading, writing and mathematics, built step by step." },
  { icon: Palette, title: "Creative & extracurricular", text: "Music, drama, dance, art and sport give every child room to shine." },
  { icon: Monitor, title: "Technology exposure", text: "Hands-on ICT learning prepares children for a digital world." },
  { icon: Sparkles, title: "Personal development", text: "Confidence, leadership, good manners and strong moral values." },
];

const facilities = [
  { img: IMG.pool, label: "Swimming pool" }, { img: IMG.ict, label: "ICT centre" },
  { img: IMG.play, label: "Playground & sports" }, { img: IMG.library, label: "Library" },
  { img: IMG.bus, label: "School transportation" }, { img: IMG.lunch, label: "Lunch programme" },
];

const activities = ["Music & drama", "Ballet & dance", "Swimming", "Taekwondo", "French & foreign languages", "Debate & spelling competitions", "Arts & crafts", "Mathematics & entrepreneurship clubs", "Excursions & educational trips"];

function Home() {
  return (
    <>
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-forest-deep">
        <img src={IMG.hero} alt="Pupils reading together with their teacher at Buuk's Ark School" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-linear-to-t from-forest-deep via-forest-deep/50 to-forest-deep/20" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 pt-40 md:pb-28">
          <p className="animate-rise mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-accent">Nursery & Primary · Ajah, Lagos</p>
          <h1 className="animate-rise max-w-4xl text-5xl leading-[1.02] text-primary-foreground md:text-8xl" style={{ animationDelay: "120ms" }}>
            Where Every Child Matters, <em className="text-accent">Every Day.</em>
          </h1>
          <p className="animate-rise mt-8 max-w-2xl text-lg leading-relaxed text-primary-foreground/85 md:text-xl" style={{ animationDelay: "240ms" }}>
            At Buuk's Ark School, we believe every child deserves an environment where curiosity is encouraged, potential is nurtured and excellence becomes a habit.
          </p>
          <div className="animate-rise mt-10 flex flex-wrap gap-4" style={{ animationDelay: "360ms" }}>
            <Link to="/admissions" className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5">Apply for Admission <ArrowRight className="h-5 w-5" /></Link>
            <Link to="/about" className="inline-flex items-center rounded-full border border-primary-foreground/40 px-8 py-4 font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10">Discover Our School</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-28 md:grid-cols-2">
        <Reveal>
          <Eyebrow>Welcome</Eyebrow>
          <h2 className="text-4xl leading-tight md:text-5xl">Everything begins with one question: <em className="text-primary">“{SCHOOL.philosophy}”</em></h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">Welcome to Buuk's Ark School, where everything we do begins with one important question: What is best for the child?</p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">That question shapes our classrooms, our timetable and the way our teachers listen. We see each child as an individual — with their own pace, interests and gifts — and we build learning around them, so that they grow in knowledge, character and confidence.</p>
          <Link to="/about" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:gap-3 transition-all">Our story & philosophy <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
        <Reveal delay={150} className="relative">
          <img src={IMG.library} alt="Children reading in the school library" loading="lazy" className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-soft" />
          <div className="absolute -bottom-8 -left-6 hidden max-w-xs rounded-3xl bg-card p-6 shadow-soft md:block">
            <p className="font-display text-xl italic text-primary">Curiosity encouraged. Potential nurtured. Excellence as a habit.</p>
          </div>
        </Reveal>
      </section>

      <section className="bg-secondary py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Our learning environment" title="A complete journey, from first steps to primary graduation" intro="Nursery and primary education, early learning and after-school services — under one caring roof." />
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {programmes.map((p, i) => (
              <Reveal key={p.title} delay={i * 120}>
                <Link to="/academics" className="group block">
                  <div className="overflow-hidden rounded-[1.75rem]"><img src={p.img} alt={p.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                  <h3 className="mt-6 text-2xl">{p.title}</h3>
                  <p className="mt-2 text-muted-foreground">{p.text}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28">
        <SectionHeading eyebrow="Why parents choose us" title="Thoughtful education, grounded in care" center />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 100}>
              <div className="h-full rounded-[1.75rem] border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:shadow-soft">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage text-primary"><r.icon className="h-6 w-6" /></span>
                <h3 className="mt-6 text-2xl">{r.title}</h3>
                <p className="mt-3 text-muted-foreground">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-forest-deep py-28 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal className="max-w-2xl">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-accent">Facilities</p>
              <h2 className="text-4xl leading-tight md:text-5xl">Spaces that invite children to learn, move and explore</h2>
            </Reveal>
            <Link to="/facilities" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-6 py-3 font-semibold hover:bg-primary-foreground/10">View all facilities <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3">
            {facilities.map((f, i) => (
              <Reveal key={f.label} delay={(i % 3) * 100} className="group relative overflow-hidden rounded-[1.5rem]">
                <img src={f.img} alt={f.label} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-forest-deep/80 to-transparent" />
                <p className="absolute bottom-4 left-5 font-display text-lg md:text-2xl">{f.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-28 lg:grid-cols-[1fr_1.1fr]">
        <div className="grid grid-cols-2 gap-4">
          <Reveal><img src={IMG.ballet} alt="Ballet class" loading="lazy" className="aspect-[3/4] w-full rounded-[1.5rem] object-cover" /></Reveal>
          <Reveal delay={150} className="pt-12"><img src={IMG.music} alt="Music class" loading="lazy" className="aspect-[3/4] w-full rounded-[1.5rem] object-cover" /></Reveal>
        </div>
        <div>
          <SectionHeading eyebrow="Activities & enrichment" title="Beyond the classroom, every talent has a stage" intro="A broad programme of clubs and activities helps children discover what they love — and build the confidence to pursue it." />
          <ul className="mt-10 flex flex-wrap gap-3">
            {activities.map((a) => <li key={a} className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium">{a}</li>)}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

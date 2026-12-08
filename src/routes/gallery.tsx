import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { IMG } from "@/lib/images";
import { PageHero } from "@/components/site/Section";
import { Lightbox, type Photo } from "@/components/site/Lightbox";
export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [{ title: "Gallery | Life at Buuk's Ark School, Ajah Lagos" }, { name: "description", content: "Photos of school life at Buuk's Ark School: classrooms, learning activities, sports, events and achievements." }, { property: "og:title", content: "Gallery | Life at Buuk's Ark School, Ajah Lagos" }, { property: "og:description", content: "Photos of school life at Buuk's Ark School: classrooms, learning activities, sports, events and achievements." }, { property: "og:type", content: "website" }, { property: "og:url", content: "/gallery" }, { name: "twitter:card", content: "summary_large_image" }],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: Page,
});

const CATS = ["All", "School environment", "Classrooms", "Learning activities", "Sports and recreation", "Events", "Student achievements"] as const;
type Cat = (typeof CATS)[number];

const photos: (Photo & { cat: Exclude<Cat, "All"> })[] = [
  { src: IMG.library, alt: "School library", cat: "School environment" },
  { src: IMG.bus, alt: "School bus at the gate", cat: "School environment" },
  { src: IMG.lunch, alt: "Lunch time together", cat: "School environment" },
  { src: IMG.primary, alt: "Primary classroom", cat: "Classrooms" },
  { src: IMG.nursery, alt: "Nursery classroom", cat: "Classrooms" },
  { src: IMG.hero, alt: "Reading with our teacher", cat: "Classrooms" },
  { src: IMG.ict, alt: "ICT lesson", cat: "Learning activities" },
  { src: IMG.art, alt: "Arts and crafts", cat: "Learning activities" },
  { src: IMG.afterschool, alt: "After-school activities", cat: "Learning activities" },
  { src: IMG.pool, alt: "Swimming lesson", cat: "Sports and recreation" },
  { src: IMG.taekwondo, alt: "Taekwondo practice", cat: "Sports and recreation" },
  { src: IMG.play, alt: "Playtime outdoors", cat: "Sports and recreation" },
  { src: IMG.ballet, alt: "Ballet class", cat: "Events" },
  { src: IMG.music, alt: "Music performance", cat: "Events" },
  { src: IMG.excursion, alt: "Educational excursion", cat: "Events" },
  { src: IMG.debate, alt: "Debate competition", cat: "Student achievements" },
];

function Page() {
  const [cat, setCat] = useState<Cat>("All");
  const [idx, setIdx] = useState<number | null>(null);
  const shown = cat === "All" ? photos : photos.filter((p) => p.cat === cat);
  return (
    <>
      <PageHero eyebrow="Gallery" title={<>Moments from <em className="text-accent">school life</em></>} intro="A glimpse into everyday learning, play and celebration at Buuk's Ark School." image={IMG.music} />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
          {CATS.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${cat === c ? "bg-primary text-primary-foreground" : "border border-border bg-card hover:bg-secondary"}`}>{c}</button>
          ))}
        </div>
        <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {shown.map((p, i) => (
            <button key={p.alt} onClick={() => setIdx(i)} className="group mb-5 block w-full break-inside-avoid overflow-hidden rounded-[1.5rem] text-left">
              <img src={p.src} alt={p.alt} loading="lazy" className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${i % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/3]"}`} />
              <span className="sr-only">Open {p.alt}</span>
            </button>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">Illustrative photos — to be replaced with the school's own photographs.</p>
      </section>
      <Lightbox photos={shown} index={idx} onClose={() => setIdx(null)} onIndex={setIdx} />
    </>
  );
}

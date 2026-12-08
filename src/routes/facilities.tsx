import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { IMG } from "@/lib/images";
import { PageHero, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { Lightbox, type Photo } from "@/components/site/Lightbox";
import { CtaBand } from "@/components/site/CtaBand";
export const Route = createFileRoute("/facilities")({
  head: () => ({
    meta: [{ title: "Facilities | Swimming Pool, ICT Centre & More — Buuk's Ark School Ajah" }, { name: "description", content: "Explore the learning environment at Buuk's Ark School, Ajah: swimming pool, ICT centre, library, playground, sick bay, school bus, lunch programme and inclusive support." }, { property: "og:title", content: "Facilities | Swimming Pool, ICT Centre & More — Buuk's Ark School Ajah" }, { property: "og:description", content: "Explore the learning environment at Buuk's Ark School, Ajah: swimming pool, ICT centre, library, playground, sick bay, school bus, lunch programme and inclusive support." }, { property: "og:type", content: "website" }, { property: "og:url", content: "/facilities" }, { name: "twitter:card", content: "summary_large_image" }],
    links: [{ rel: "canonical", href: "/facilities" }],
  }),
  component: Page,
});

// Facilities publicly associated with the school. Confirm each is currently available before publishing.
const items = [
  { src: IMG.pool, title: "Swimming pool", text: "Supervised swimming lessons build water safety, fitness and confidence.", span: "md:col-span-2 md:row-span-2" },
  { src: IMG.ict, title: "ICT centre", text: "Hands-on computer lessons for digital skills and early coding.", span: "" },
  { src: IMG.library, title: "Library", text: "A cosy reading space that grows a lifelong love of books.", span: "" },
  { src: IMG.play, title: "Playground & sports", text: "Open space to run, play and learn teamwork.", span: "md:col-span-2" },
  { src: IMG.bus, title: "School transportation", text: "School bus service for families in surrounding areas.", span: "" },
  { src: IMG.lunch, title: "Lunch programme", text: "Wholesome meals enjoyed together.", span: "" },
  { src: IMG.afterschool, title: "Sick bay & inclusive learning support", text: "A dedicated sick bay for first care, and support for children with different learning needs.", span: "md:col-span-2" },
];

function Page() {
  const [idx, setIdx] = useState<number | null>(null);
  const photos: Photo[] = items.map((i) => ({ src: i.src, alt: i.title, caption: `${i.title} — ${i.text}` }));
  return (
    <>
      <PageHero eyebrow="Facilities" title={<>A learning environment <em className="text-accent">designed for children</em></>} intro="Safe, well-kept spaces for study, creativity, sport and rest." image={IMG.pool} />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading eyebrow="Our spaces" title="Explore the school" intro="Click any photo to view it larger." />
        <div className="mt-14 grid auto-rows-[260px] grid-cols-1 gap-5 md:grid-cols-4">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={(i % 4) * 80} className={it.span}>
              <button onClick={() => setIdx(i)} className="group relative h-full w-full overflow-hidden rounded-[1.75rem] text-left">
                <img src={it.src} alt={it.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-forest-deep/85 via-forest-deep/10 to-transparent" />
                <div className="absolute bottom-0 p-6 text-primary-foreground">
                  <h3 className="text-2xl">{it.title}</h3>
                  <p className="mt-1 max-w-md text-sm text-primary-foreground/80">{it.text}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">Photos shown are illustrative and will be replaced with photographs of the school.</p>
      </section>
      <Lightbox photos={photos} index={idx} onClose={() => setIdx(null)} onIndex={setIdx} />
      <CtaBand />
    </>
  );
}

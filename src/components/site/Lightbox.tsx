import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type Photo = { src: string; alt: string; caption?: string };

export function Lightbox({ photos, index, onClose, onIndex }: { photos: Photo[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const open = index !== null;
  const n = photos.length;
  useEffect(() => {
    if (index === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % n);
      if (e.key === "ArrowLeft") onIndex((index - 1 + n) % n);
    };
    document.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", key); document.body.style.overflow = ""; };
  }, [index, n, onClose, onIndex]);
  if (!open) return null;
  const p = photos[index];
  if (!p) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label={p.alt} className="fixed inset-0 z-[100] flex items-center justify-center bg-forest-deep/95 p-4 animate-rise" onClick={onClose}>
      <button className="absolute right-5 top-5 rounded-full bg-primary-foreground/10 p-3 text-primary-foreground" aria-label="Close" onClick={onClose}><X /></button>
      <button className="absolute left-3 rounded-full bg-primary-foreground/10 p-3 text-primary-foreground md:left-8" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); onIndex((index - 1 + n) % n); }}><ChevronLeft /></button>
      <figure className="max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <img src={p.src} alt={p.alt} className="max-h-[80vh] w-auto rounded-2xl object-contain" />
        <figcaption className="mt-4 text-center text-primary-foreground/80">{p.caption ?? p.alt}</figcaption>
      </figure>
      <button className="absolute right-3 rounded-full bg-primary-foreground/10 p-3 text-primary-foreground md:right-8" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); onIndex((index + 1) % n); }}><ChevronRight /></button>
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useCallback } from "react";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  Home,
  Building2,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const title = "Campus & Classroom Gallery | SEG Academy Varanasi";
const description =
  "Explore SEG Academy's Varanasi campus, live market trading classrooms, student certification ceremonies, and practical workshop moments.";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

const galleryImages = [
  { src: "/gallery/seg-gallery-09.jpg", alt: "SEG Academy classroom & student certification batch" },
  { src: "/gallery/2025-03-01.webp", alt: "SEG Academy Varanasi campus & classroom session" },
  { src: "/gallery/2024-08-16.webp", alt: "SEG Academy trading institute interior & training" },
  { src: "/gallery/seg-gallery-01.jpg", alt: "SEG Academy practical stock market session" },
  { src: "/gallery/seg-gallery-02.jpg", alt: "SEG Academy students & mentor interaction" },
  { src: "/gallery/seg-gallery-03.jpg", alt: "SEG Academy live terminal classroom" },
  { src: "/gallery/seg-gallery-04.jpg", alt: "SEG Academy certification distribution" },
  { src: "/gallery/seg-gallery-05.jpg", alt: "SEG Academy cohort workshop" },
  { src: "/gallery/seg-gallery-06.jpg", alt: "SEG Academy market analysis training" },
  { src: "/gallery/seg-gallery-07.jpg", alt: "SEG Academy Varanasi study center" },
  { src: "/gallery/seg-gallery-08.jpg", alt: "SEG Academy batch celebration & mentorship" },
  { src: "/gallery/seg-gallery-10.jpg", alt: "SEG Academy technical chart classroom" },
  { src: "/gallery/seg-gallery-11.jpg", alt: "SEG Academy student group photo" },
  { src: "/gallery/seg-gallery-12.jpg", alt: "SEG Academy classroom learning environment" },
  { src: "/gallery/seg-gallery-13.jpg", alt: "SEG Academy workshop participants" },
  { src: "/gallery/seg-gallery-14.jpg", alt: "SEG Academy practical trading desk" },
  { src: "/gallery/seg-gallery-15.jpg", alt: "SEG Academy faculty & student session" },
  { src: "/gallery/seg-gallery-16.jpg", alt: "SEG Academy academy campus highlights" },
  { src: "/gallery/seg-gallery-17.jpg", alt: "SEG Academy student achievement & certificates" },
  { src: "/gallery/seg-gallery-18.jpg", alt: "SEG Academy institutional training moment" },
];

function GalleryPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryImages.length) % galleryImages.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryImages.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-foreground flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="pt-28 lg:pt-32">
          {/* Header Banner */}
          <section className="relative overflow-hidden bg-[#140726] py-12 lg:py-16 text-white border-b border-purple-500/20">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#FF8A24]/15 blur-3xl"
            />
            <div className="mx-auto max-w-[1280px] px-5 lg:px-8 relative z-10">
              <div className="flex items-center gap-2 text-xs text-white/60 mb-4">
                <Link to="/" className="hover:text-white inline-flex items-center gap-1">
                  <Home className="h-3.5 w-3.5" /> Home
                </Link>
                <span>/</span>
                <span className="text-[#FF8A24] font-semibold">Gallery</span>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-[#FF8A24]/15 border border-[#FF8A24]/30 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF8A24]">
                <Camera className="h-3.5 w-3.5" /> Campus &amp; Classroom Archives
              </div>

              <h1 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                Life at SEG Academy
              </h1>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-white/75 leading-relaxed">
                Glimpses of our Varanasi trading classrooms, live market mentorship sessions,
                student certification batches, and practical workshop moments.
              </p>
            </div>
          </section>

          {/* Photo Grid */}
          <section className="py-12 lg:py-16">
            <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#351650]">
                  <Building2 className="h-4 w-4 text-[#FF8A24]" />
                  <span>{galleryImages.length} Verified Campus Photos</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Click any photo to view full screen
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {galleryImages.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E5DDF0] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lift cursor-pointer text-left"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <div className="pointer-events-none absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#351650] shadow-md opacity-0 transition-all duration-300 group-hover:opacity-100">
                      <ZoomIn className="h-4 w-4" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery photo preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm animate-in fade-in duration-150"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close preview"
            className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            className="relative max-h-[85vh] max-w-5xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryImages[selectedIndex].src}
              alt={galleryImages[selectedIndex].alt}
              className="max-h-[85vh] w-auto max-w-full object-contain rounded-2xl"
            />
            <div className="mt-2 text-center text-xs text-white/75">
              {selectedIndex + 1} / {galleryImages.length}
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}

      <Footer />
    </div>
  );
}

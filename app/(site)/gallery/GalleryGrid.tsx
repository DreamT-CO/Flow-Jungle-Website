"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

type GalleryImage = { src: string; alt: string; span?: string };

export default function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      <section className="px-3 sm:px-4 md:px-8 pb-16 sm:pb-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5 sm:gap-2 md:gap-3 max-w-7xl mx-auto">
          {images.map((img, i) => (
            <ScrollReveal
              key={i}
              delay={i * 50}
              className={`${img.span || ""} ${img.span?.includes("col-span-2") ? "col-span-2 sm:col-span-2" : ""}`}
            >
              <button
                onClick={() => setLightbox(i)}
                className="w-full h-full overflow-hidden aspect-square group relative"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </button>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-primary-foreground hover:opacity-70 transition-opacity"
            aria-label="Close lightbox"
          >
            <X size={32} />
          </button>
          <div className="relative max-w-full max-h-[85vh] w-full h-full">
            <Image
              src={images[lightbox].src}
              alt={images[lightbox].alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}

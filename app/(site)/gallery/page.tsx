import ScrollReveal from "@/components/ScrollReveal";
import { getSiteContent } from "@/lib/site-content";
import GalleryGrid from "./GalleryGrid";

const galleryItems = [
  { key: "hero-jungle", span: "col-span-2 row-span-2" },
  { key: "bungalow-bamboo" },
  { key: "yoga" },
  { key: "bungalow-sunset" },
  { key: "spa" },
  { key: "sunset-view", span: "col-span-2" },
  { key: "jungle-hike" },
  { key: "dining" },
  { key: "bungalow-canopy" },
  { key: "sound-healing" },
  { key: "jungle-pool" },
  { key: "breakfast-terrace" },
];

export default async function GalleryPage() {
  const c = await getSiteContent();
  const images = galleryItems.map((item) => {
    const media = c.media(item.key);
    return { src: media.url, alt: media.alt, span: item.span };
  });

  return (
    <main className="pt-24">
      <section className="section-padding text-center">
        <ScrollReveal>
          <p className="caption-text text-muted-foreground mb-4">{c.text("gallery.caption")}</p>
          <h1 className="heading-section">{c.text("gallery.heading")}</h1>
        </ScrollReveal>
      </section>

      <GalleryGrid images={images} />
    </main>
  );
}

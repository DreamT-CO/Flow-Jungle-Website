import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import { getSiteContent } from "@/lib/site-content";

const bungalowKeys = [
  { mediaKey: "bungalow-bamboo", idx: 1 },
  { mediaKey: "bungalow-sunset", idx: 2 },
  { mediaKey: "bungalow-canopy", idx: 3 },
  { mediaKey: "hero-jungle", idx: 4 },
];

export default async function BungalowsPage() {
  const c = await getSiteContent();
  const bungalows = bungalowKeys.map(({ mediaKey, idx }) => ({
    name: c.text(`bungalow.${idx}.name`),
    description: c.text(`bungalow.${idx}.description`),
    features: c.text(`bungalow.${idx}.features`).split("|").filter(Boolean),
    media: c.media(mediaKey),
  }));

  return (
    <main className="pt-24">
      <section className="py-10 md:py-16 px-6 text-center">
        <ScrollReveal>
          <p className="caption-text text-muted-foreground mb-4">{c.text("bungalows.caption")}</p>
          <h1 className="heading-section mb-6">{c.text("bungalows.heading")}</h1>
          <p className="body-text text-muted-foreground max-w-lg mx-auto">
            {c.text("bungalows.intro")}
          </p>
        </ScrollReveal>
      </section>

      {bungalows.map((b, i) => (
        <section key={b.name} className={`section-padding ${i % 2 === 1 ? "bg-card" : ""}`}>
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <ScrollReveal className={i % 2 === 1 ? "lg:order-2" : ""}>
              <div className="relative overflow-hidden aspect-[4/3]">
                <Image
                  src={b.media.url}
                  alt={b.media.alt || b.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200} className={i % 2 === 1 ? "lg:order-1" : ""}>
              <p className="caption-text text-muted-foreground mb-4">
                Residence {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="heading-section mb-6">{b.name}</h2>
              <p className="body-text text-muted-foreground mb-8">{b.description}</p>
              <ul className="space-y-3 mb-10">
                {b.features.map((f) => (
                  <li key={f} className="body-text flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/booking"
                className="caption-text border-b border-foreground/30 pb-1 hover:border-foreground transition-colors duration-300"
              >
                Reserve This Bungalow
              </Link>
            </ScrollReveal>
          </div>
        </section>
      ))}
    </main>
  );
}

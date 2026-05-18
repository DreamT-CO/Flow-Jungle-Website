import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import RetreatCalendar from "@/components/RetreatCalendar";
import { getSiteContent } from "@/lib/site-content";

const experienceKeys = [
  { mediaKey: "yoga", idx: 1 },
  { mediaKey: "jungle-hike", idx: 2 },
  { mediaKey: "dining", idx: 3 },
  { mediaKey: "sound-healing", idx: 4 },
  { mediaKey: "spa", idx: 5 },
  { mediaKey: "sunset-view", idx: 6 },
];

export default async function ExperiencesPage() {
  const c = await getSiteContent();
  const experiences = experienceKeys.map(({ mediaKey, idx }) => ({
    title: c.text(`experience.${idx}.title`),
    subtitle: c.text(`experience.${idx}.subtitle`),
    description: c.text(`experience.${idx}.description`),
    media: c.media(mediaKey),
  }));

  return (
    <main className="pt-24">
      <section className="section-padding text-center">
        <ScrollReveal>
          <p className="caption-text text-muted-foreground mb-4">{c.text("experiences.caption")}</p>
          <h1 className="heading-section mb-6">{c.text("experiences.heading")}</h1>
          <p className="body-text text-muted-foreground max-w-lg mx-auto">
            {c.text("experiences.intro")}
          </p>
        </ScrollReveal>
      </section>

      {experiences.map((exp, i) => (
        <section key={exp.title} className={i % 2 === 0 ? "" : "bg-card"}>
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-0">
            <ScrollReveal className={i % 2 === 1 ? "lg:order-2" : ""}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={exp.media.url}
                  alt={exp.media.alt || exp.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200} className={`flex items-center ${i % 2 === 1 ? "lg:order-1" : ""}`}>
              <div className="p-12 md:p-20">
                <p className="caption-text text-muted-foreground mb-4">{exp.subtitle}</p>
                <h2 className="heading-section mb-6">{exp.title}</h2>
                <p className="body-text text-muted-foreground mb-8">{exp.description}</p>
                <Link
                  href="/booking"
                  className="caption-text border-b border-foreground/30 pb-1 hover:border-foreground transition-colors duration-300"
                >
                  Inquire
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>
      ))}

      <RetreatCalendar />
    </main>
  );
}

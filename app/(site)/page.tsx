import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import RetreatCalendar from "@/components/RetreatCalendar";
import { getSiteContent } from "@/lib/site-content";

export default async function HomePage() {
  const c = await getSiteContent();
  const hero = c.media("hero-jungle");
  const spa = c.media("spa");
  const bungalowImgs = [
    { ...c.media("bungalow-bamboo"), name: c.text("index.bungalow.1.name") },
    { ...c.media("bungalow-sunset"), name: c.text("index.bungalow.2.name") },
    { ...c.media("bungalow-canopy"), name: c.text("index.bungalow.3.name") },
  ];
  const expItems = [
    { ...c.media("yoga"), title: c.text("index.experience.1.title"), desc: c.text("index.experience.1.desc") },
    { ...c.media("jungle-hike"), title: c.text("index.experience.2.title"), desc: c.text("index.experience.2.desc") },
    { ...c.media("sound-healing"), title: c.text("index.experience.3.title"), desc: c.text("index.experience.3.desc") },
    { ...c.media("sunset-view"), title: c.text("index.experience.4.title"), desc: c.text("index.experience.4.desc") },
  ];

  return (
    <main>
      {/* Hero */}
      <section className="relative h-[100svh] flex items-center justify-center overflow-hidden">
        <Image
          src={hero.url}
          alt={hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-foreground/30" />
        <div className="relative z-10 text-center text-primary-foreground px-6">
          <h1 className="heading-hero mb-3 sm:mb-4">{c.text("index.hero.title")}</h1>
          <p className="font-heading text-lg sm:text-xl md:text-2xl tracking-[0.3em] sm:tracking-[0.4em] font-light mb-2">
            {c.text("index.hero.subtitle")}
          </p>
          <p className="caption-text mb-8 sm:mb-12 opacity-80">
            {c.text("index.hero.location")}
          </p>
          <Link
            href="/bungalows"
            className="inline-block caption-text border border-primary-foreground/60 px-8 sm:px-10 py-3 sm:py-4 hover:bg-primary-foreground/10 transition-all duration-500"
          >
            {c.text("index.hero.cta")}
          </Link>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-10 md:py-16 px-6 text-center max-w-3xl mx-auto">
        <ScrollReveal>
          <p className="font-heading text-2xl md:text-4xl font-light leading-relaxed italic text-foreground/80 whitespace-pre-line">
            {c.text("index.philosophy.quote")}
          </p>
        </ScrollReveal>
      </section>

      {/* Bungalows */}
      <section className="section-padding">
        <ScrollReveal>
          <p className="caption-text text-muted-foreground mb-4 text-center">
            {c.text("index.bungalows.caption")}
          </p>
          <h2 className="heading-section text-center mb-8 sm:mb-16">
            {c.text("index.bungalows.heading")}
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 max-w-7xl mx-auto">
          {bungalowImgs.map((b, i) => (
            <ScrollReveal key={b.name} delay={i * 150}>
              <div className="group relative overflow-hidden aspect-[4/5] sm:aspect-[3/4]">
                <Image
                  src={b.url}
                  alt={b.alt || b.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-5 sm:p-8">
                  <h3 className="heading-card text-primary-foreground">{b.name}</h3>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal>
          <div className="text-center mt-12">
            <Link
              href="/bungalows"
              className="caption-text border-b border-foreground/30 pb-1 hover:border-foreground transition-colors duration-300"
            >
              {c.text("index.bungalows.cta")}
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* Experience */}
      <section className="section-padding bg-card">
        <ScrollReveal>
          <p className="caption-text text-muted-foreground mb-4 text-center">
            {c.text("index.experiences.caption")}
          </p>
          <h2 className="heading-section text-center mb-8 sm:mb-16">
            {c.text("index.experiences.heading")}
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-6xl mx-auto">
          {expItems.map((exp, i) => (
            <ScrollReveal key={exp.title} delay={i * 100}>
              <div className="group relative overflow-hidden aspect-[4/3]">
                <Image
                  src={exp.url}
                  alt={exp.alt || exp.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/40 transition-colors duration-500" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-primary-foreground">
                  <h3 className="heading-card mb-2">{exp.title}</h3>
                  <p className="body-text opacity-80">{exp.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Wellness */}
      <section className="relative h-[50vh] sm:h-[70vh]">
        <Image
          src={spa.url}
          alt={spa.alt}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-foreground/40 flex items-center justify-center">
          <ScrollReveal>
            <div className="text-center text-primary-foreground max-w-xl px-6">
              <p className="caption-text mb-4 opacity-70">
                {c.text("index.wellness.caption")}
              </p>
              <h2 className="heading-section mb-6">{c.text("index.wellness.heading")}</h2>
              <p className="body-text opacity-80 mb-8">{c.text("index.wellness.body")}</p>
              <Link
                href="/experiences"
                className="caption-text border-b border-primary-foreground/50 pb-1 hover:border-primary-foreground transition-colors duration-300"
              >
                {c.text("index.wellness.cta")}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <RetreatCalendar />

      {/* CTA */}
      <section className="section-padding text-center">
        <ScrollReveal>
          <h2 className="heading-section mb-6">{c.text("index.cta.heading")}</h2>
          <p className="body-text text-muted-foreground max-w-md mx-auto mb-10">
            {c.text("index.cta.body")}
          </p>
          <Link
            href="/booking"
            className="inline-block caption-text bg-foreground text-background px-12 py-4 hover:bg-foreground/90 transition-colors duration-300"
          >
            {c.text("index.cta.button")}
          </Link>
        </ScrollReveal>
      </section>
    </main>
  );
}

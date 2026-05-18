import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import { getSiteContent } from "@/lib/site-content";

export default async function AboutPage() {
  const c = await getSiteContent();
  const sunset = c.media("sunset-view");
  const hike = c.media("jungle-hike");

  return (
    <main className="pt-24">
      <section className="section-padding text-center max-w-3xl mx-auto">
        <ScrollReveal>
          <p className="caption-text text-muted-foreground mb-4">{c.text("about.caption")}</p>
          <h1 className="heading-section mb-8">{c.text("about.heading")}</h1>
          <p className="body-text text-muted-foreground leading-loose">{c.text("about.intro")}</p>
        </ScrollReveal>
      </section>

      <section className="relative h-[40vh] sm:h-[60vh]">
        <Image src={sunset.url} alt={sunset.alt} fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-foreground/30" />
      </section>

      <section className="section-padding max-w-3xl mx-auto">
        <ScrollReveal>
          <p className="body-text text-muted-foreground leading-loose mb-8">
            {c.text("about.body1")}
          </p>
          <p className="body-text text-muted-foreground leading-loose mb-8">
            {c.text("about.body2")}
          </p>
          <p className="font-heading text-xl sm:text-2xl md:text-3xl font-light italic text-center my-10 sm:my-16 text-foreground/80 whitespace-pre-line">
            {c.text("about.pullquote")}
          </p>
          <p className="body-text text-muted-foreground leading-loose mb-8">
            {c.text("about.body3")}
          </p>
        </ScrollReveal>
      </section>

      <section className="relative h-[35vh] sm:h-[50vh]">
        <Image src={hike.url} alt={hike.alt} fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-foreground/20" />
      </section>

      <section className="section-padding text-center max-w-2xl mx-auto">
        <ScrollReveal>
          <h2 className="heading-section mb-6">{c.text("about.closing.heading")}</h2>
          <p className="body-text text-muted-foreground leading-loose">
            {c.text("about.closing.body")}
          </p>
        </ScrollReveal>
      </section>
    </main>
  );
}

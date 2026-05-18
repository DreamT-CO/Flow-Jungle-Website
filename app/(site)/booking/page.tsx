import ScrollReveal from "@/components/ScrollReveal";
import { getSiteContent } from "@/lib/site-content";
import BookingForm from "./BookingForm";

export default async function BookingPage() {
  const c = await getSiteContent();

  return (
    <main className="pt-24">
      <section className="section-padding">
        <div className="max-w-2xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="caption-text text-muted-foreground mb-4">{c.text("booking.caption")}</p>
              <h1 className="heading-section mb-6">{c.text("booking.heading")}</h1>
              <p className="body-text text-muted-foreground">{c.text("booking.intro")}</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <BookingForm />
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}

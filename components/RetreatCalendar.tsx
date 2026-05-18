import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import { Badge } from "@/components/ui/badge";
import { getRetreats } from "@/lib/site-content";

const RetreatCalendar = async () => {
  const retreats = await getRetreats();

  return (
    <section className="section-padding bg-card">
      <ScrollReveal>
        <p className="caption-text text-muted-foreground mb-4 text-center">Calendar</p>
        <h2 className="heading-section text-center mb-4">Upcoming Retreats</h2>
        <p className="body-text text-muted-foreground text-center max-w-lg mx-auto mb-16">
          Transformative programs designed to slow you down and open you up.
        </p>
      </ScrollReveal>

      <div className="max-w-4xl mx-auto space-y-4">
        {retreats.map((retreat, i) => {
          const isFull = retreat.spots === 0;
          const isLow = retreat.spots > 0 && retreat.spots <= 3;

          return (
            <ScrollReveal key={retreat.name} delay={i * 80}>
              <div
                className={`border border-border/60 p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-4 md:gap-8 transition-colors duration-300 ${
                  isFull ? "opacity-50" : "hover:bg-background"
                }`}
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading text-lg md:text-xl font-light tracking-wide mb-1">
                    {retreat.name}
                  </h3>
                  <p className="body-text text-muted-foreground text-sm">
                    {retreat.focus}
                  </p>
                </div>

                <div className="flex flex-col md:items-end gap-2 md:text-right shrink-0">
                  <p className="caption-text text-foreground/80">{retreat.dates}</p>
                  <p className="text-xs text-muted-foreground">{retreat.duration}</p>
                </div>

                <div className="shrink-0 flex items-center gap-3">
                  {isFull ? (
                    <Badge variant="secondary" className="bg-muted text-muted-foreground text-xs tracking-wider uppercase">
                      Full
                    </Badge>
                  ) : isLow ? (
                    <Badge variant="secondary" className="bg-accent text-accent-foreground text-xs tracking-wider uppercase">
                      {retreat.spots} spots left
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-primary/10 text-primary text-xs tracking-wider uppercase">
                      {retreat.spots} spots
                    </Badge>
                  )}

                  {!isFull && (
                    <Link
                      href="/booking"
                      className="caption-text border-b border-foreground/30 pb-0.5 hover:border-foreground transition-colors duration-300 text-sm whitespace-nowrap"
                    >
                      Reserve
                    </Link>
                  )}
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
};

export default RetreatCalendar;

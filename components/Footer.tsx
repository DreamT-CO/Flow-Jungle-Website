import Link from "next/link";
import { getSiteContent } from "@/lib/site-content";

const Footer = async () => {
  const c = await getSiteContent();

  return (
    <footer className="bg-primary/90 text-primary-foreground section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 sm:gap-16 mb-12 md:mb-16">
          <div>
            <h3 className="font-heading text-3xl tracking-[0.3em] font-light mb-6">FLOW</h3>
            <p className="body-text opacity-70 whitespace-pre-line">
              {c.text("footer.tagline")}
            </p>
          </div>
          <div>
            <p className="caption-text mb-6 opacity-50">Navigate</p>
            <div className="flex flex-col gap-3">
              {["Bungalows", "Experiences", "About", "Gallery", "Booking"].map((item) => (
                <Link
                  key={item}
                  href={`/${item.toLowerCase()}`}
                  className="body-text opacity-70 hover:opacity-100 transition-opacity"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="caption-text mb-6 opacity-50">Contact</p>
            <div className="body-text opacity-70 space-y-2">
              <p>{c.text("footer.email")}</p>
              <p>{c.text("footer.phone")}</p>
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10 pt-8">
          <p className="caption-text opacity-30">
            {c.text("footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Bungalows", path: "/bungalows" },
  { label: "Experiences", path: "/experiences" },
  { label: "About", path: "/about" },
  { label: "Gallery", path: "/gallery" },
  { label: "Book", path: "/booking" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  const showBg = scrolled || !isHome || menuOpen;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        showBg
          ? "bg-background/95 backdrop-blur-sm shadow-sm text-foreground"
          : "bg-transparent text-white"
      }`}
    >
      <div className="flex items-center justify-between px-5 sm:px-6 md:px-12 lg:px-24 py-4 sm:py-5">
        <Link href="/" className="font-heading text-lg sm:text-xl md:text-2xl tracking-[0.3em] font-light">
          FLOW
        </Link>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`caption-text transition-colors duration-300 ${
                showBg ? "hover:text-primary" : "hover:text-white/70"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-background/98 backdrop-blur-sm px-5 pb-6 animate-fade-in">
          <div className="flex flex-col gap-5 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className="caption-text text-base hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

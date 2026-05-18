"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const FloatingBookButton = () => {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname?.startsWith("/admin") || pathname === "/booking") return null;

  return (
    <Link
      href="/booking"
      className={`fixed bottom-6 right-4 sm:bottom-8 sm:right-8 z-50 bg-foreground text-background caption-text px-6 py-3 sm:px-8 sm:py-4 shadow-lg hover:bg-foreground/90 transition-all duration-500 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      Book Now
    </Link>
  );
};

export default FloatingBookButton;

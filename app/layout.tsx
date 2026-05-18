import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "FLOW Jungle Residency — Koh Phangan",
  description:
    "A hidden jungle sanctuary on Koh Phangan where time slows down and life flows again. Bungalows, retreats, yoga, and sound healing.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

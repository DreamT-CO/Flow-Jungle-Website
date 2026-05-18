import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { textDefaults, mediaDefaults } from "@/lib/content-defaults";

export const metadata = { title: "FLOW · CRM Dashboard" };
export const dynamic = "force-dynamic";

async function getCounts() {
  const supabase = createClient();
  if (!supabase) return null;

  const [contentCount, mediaCount, retreatCount, bookingCount] = await Promise.all([
    supabase.from("site_content").select("key", { count: "exact", head: true }),
    supabase.from("media").select("key", { count: "exact", head: true }),
    supabase.from("retreats").select("id", { count: "exact", head: true }),
    supabase.from("bookings").select("id", { count: "exact", head: true }),
  ]);

  return {
    contentOverrides: contentCount.count ?? 0,
    mediaOverrides: mediaCount.count ?? 0,
    retreats: retreatCount.count ?? 0,
    bookings: bookingCount.count ?? 0,
  };
}

export default async function AdminDashboard() {
  const counts = await getCounts();
  const totalText = Object.keys(textDefaults).length;
  const totalMedia = Object.keys(mediaDefaults).length;

  const tiles = [
    {
      href: "/admin/content",
      title: "Site Text",
      body: counts
        ? `${counts.contentOverrides} of ${totalText} text fields customized.`
        : `Edit any of the ${totalText} headlines, captions, and body copy on the public site.`,
    },
    {
      href: "/admin/media",
      title: "Photos",
      body: counts
        ? `${counts.mediaOverrides} of ${totalMedia} photos replaced.`
        : `Upload replacements for any of the ${totalMedia} photos used across the site.`,
    },
    {
      href: "/admin/retreats",
      title: "Retreats",
      body: counts
        ? `${counts.retreats} retreats published in the calendar.`
        : `Manage the upcoming retreats shown on the home and experiences pages.`,
    },
    {
      href: "/admin/bookings",
      title: "Bookings",
      body: counts ? `${counts.bookings} booking requests received.` : "Booking requests inbox.",
    },
  ];

  return (
    <div>
      <h1 className="font-heading text-3xl mb-2">Welcome back</h1>
      <p className="body-text text-muted-foreground mb-10">
        Make changes here, then refresh the public site to see them live.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {tiles.map((tile) => (
          <Link
            key={tile.href}
            href={tile.href}
            className="block border border-border p-6 hover:bg-card transition-colors"
          >
            <h2 className="font-heading text-xl mb-2">{tile.title}</h2>
            <p className="body-text text-muted-foreground text-sm">{tile.body}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

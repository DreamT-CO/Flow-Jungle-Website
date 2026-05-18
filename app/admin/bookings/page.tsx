import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "FLOW · Bookings" };
export const dynamic = "force-dynamic";

export default async function BookingsPage() {
  const supabase = createClient();
  const { data: bookings } =
    (await supabase
      ?.from("bookings")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200)) ?? {};

  return (
    <div>
      <h1 className="font-heading text-3xl mb-2">Booking requests</h1>
      <p className="body-text text-muted-foreground mb-8">
        Inbound booking requests from the public booking form, newest first.
      </p>

      {!bookings || bookings.length === 0 ? (
        <p className="body-text text-muted-foreground">No requests yet.</p>
      ) : (
        <div className="space-y-3">
          {bookings.map((b) => (
            <div key={b.id} className="border border-border p-4 bg-card/40">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <div>
                  <p className="font-heading text-lg">{b.name}</p>
                  <a
                    href={`mailto:${b.email}`}
                    className="text-xs text-muted-foreground hover:text-foreground"
                  >
                    {b.email}
                  </a>
                </div>
                <p className="text-xs text-muted-foreground">
                  {new Date(b.created_at).toLocaleString()}
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                <div>
                  <p className="caption-text text-muted-foreground">Check in</p>
                  <p>{b.check_in}</p>
                </div>
                <div>
                  <p className="caption-text text-muted-foreground">Check out</p>
                  <p>{b.check_out}</p>
                </div>
                <div>
                  <p className="caption-text text-muted-foreground">Guests</p>
                  <p>{b.guests}</p>
                </div>
                <div>
                  <p className="caption-text text-muted-foreground">Status</p>
                  <p>{b.status}</p>
                </div>
              </div>
              {b.message && (
                <p className="mt-3 body-text text-muted-foreground whitespace-pre-line">
                  {b.message}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

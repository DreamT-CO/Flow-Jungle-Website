import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const bookingSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email().max(255),
  checkIn: z.string().min(1),
  checkOut: z.string().min(1),
  guests: z.coerce.number().int().min(1).max(20),
  message: z.string().max(1000).optional().default(""),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check your form and try again." },
      { status: 400 },
    );
  }

  const supabase = createClient();
  if (!supabase) {
    // Supabase not configured — accept the form so the demo still works.
    return NextResponse.json({ ok: true, persisted: false });
  }

  const { error } = await supabase.from("bookings").insert({
    name: parsed.data.name,
    email: parsed.data.email,
    check_in: parsed.data.checkIn,
    check_out: parsed.data.checkOut,
    guests: parsed.data.guests,
    message: parsed.data.message,
  });

  if (error) {
    return NextResponse.json(
      { error: "Could not save your request. Please email us directly." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, persisted: true });
}

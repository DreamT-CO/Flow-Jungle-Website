"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

async function adminClient() {
  const supabase = createClient();
  if (!supabase) throw new Error("Supabase not configured.");
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in.");
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();
  if (profile?.role !== "admin") throw new Error("Forbidden.");
  return supabase;
}

export type RetreatInput = {
  id?: string;
  name: string;
  dates: string;
  duration: string;
  focus: string;
  spots: number;
  total: number;
  display_order: number;
};

export async function upsertRetreat(input: RetreatInput) {
  const supabase = await adminClient();
  const payload = {
    name: input.name,
    dates: input.dates,
    duration: input.duration,
    focus: input.focus,
    spots: input.spots,
    total: input.total,
    display_order: input.display_order,
  };

  const query = input.id?.startsWith("default-") || !input.id
    ? supabase.from("retreats").insert(payload).select().single()
    : supabase.from("retreats").update(payload).eq("id", input.id).select().single();

  const { data, error } = await query;
  if (error) return { ok: false as const, error: error.message };

  revalidatePath("/", "layout");
  return { ok: true as const, retreat: data };
}

export async function deleteRetreat(id: string) {
  if (id.startsWith("default-")) return { ok: true as const };
  const supabase = await adminClient();
  const { error } = await supabase.from("retreats").delete().eq("id", id);
  if (error) return { ok: false as const, error: error.message };
  revalidatePath("/", "layout");
  return { ok: true as const };
}

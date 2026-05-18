"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

async function assertAdmin() {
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
  return { supabase, userId: user.id };
}

export async function saveContent(key: string, value: string) {
  if (!key) return { ok: false, error: "Missing key." };
  const { supabase, userId } = await assertAdmin();
  const trimmed = value.trim();

  if (!trimmed) {
    const { error } = await supabase.from("site_content").delete().eq("key", key);
    if (error) return { ok: false, error: error.message };
  } else {
    const { error } = await supabase
      .from("site_content")
      .upsert({ key, value, updated_by: userId, updated_at: new Date().toISOString() });
    if (error) return { ok: false, error: error.message };
  }

  revalidatePath("/", "layout");
  return { ok: true };
}

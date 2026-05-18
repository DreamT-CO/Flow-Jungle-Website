import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

const BUCKET = "site-media";
const MAX_BYTES = 8 * 1024 * 1024; // 8 MB
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);

async function requireAdmin() {
  const supabase = createClient();
  if (!supabase) return { error: "Supabase not configured.", status: 500 as const };
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not signed in.", status: 401 as const };
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();
  if (profile?.role !== "admin") return { error: "Forbidden.", status: 403 as const };
  return { user, supabase };
}

export async function POST(request: Request) {
  const gate = await requireAdmin();
  if ("error" in gate) return NextResponse.json({ error: gate.error }, { status: gate.status });

  const form = await request.formData();
  const key = String(form.get("key") || "").trim();
  const alt = String(form.get("alt") || "").trim();
  const file = form.get("file");

  if (!key) return NextResponse.json({ error: "Missing key." }, { status: 400 });
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Upload a file." }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "Image must be ≤ 8 MB." }, { status: 400 });
  }
  if (!ALLOWED.has(file.type)) {
    return NextResponse.json({ error: "Use JPG, PNG, WEBP or AVIF." }, { status: 400 });
  }

  const admin = createAdminClient();
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const path = `${key}/${Date.now()}.${ext}`;

  const bytes = new Uint8Array(await file.arrayBuffer());
  const { error: uploadError } = await admin.storage
    .from(BUCKET)
    .upload(path, bytes, { contentType: file.type, upsert: false });

  if (uploadError) {
    return NextResponse.json({ error: uploadError.message }, { status: 500 });
  }

  const { data: pub } = admin.storage.from(BUCKET).getPublicUrl(path);
  const publicUrl = pub.publicUrl;

  const { data: existing } = await admin
    .from("media")
    .select("storage_path")
    .eq("key", key)
    .maybeSingle();

  const { error: upsertError } = await admin.from("media").upsert({
    key,
    url: publicUrl,
    alt,
    storage_path: path,
    updated_at: new Date().toISOString(),
  });

  if (upsertError) {
    return NextResponse.json({ error: upsertError.message }, { status: 500 });
  }

  // Best-effort cleanup of the previous file.
  if (existing?.storage_path && existing.storage_path !== path) {
    await admin.storage.from(BUCKET).remove([existing.storage_path]);
  }

  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true, url: publicUrl });
}

export async function DELETE(request: Request) {
  const gate = await requireAdmin();
  if ("error" in gate) return NextResponse.json({ error: gate.error }, { status: gate.status });

  const { searchParams } = new URL(request.url);
  const key = searchParams.get("key");
  if (!key) return NextResponse.json({ error: "Missing key." }, { status: 400 });

  const admin = createAdminClient();
  const { data: existing } = await admin
    .from("media")
    .select("storage_path")
    .eq("key", key)
    .maybeSingle();

  const { error } = await admin.from("media").delete().eq("key", key);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  if (existing?.storage_path) {
    await admin.storage.from(BUCKET).remove([existing.storage_path]);
  }

  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}

export async function PATCH(request: Request) {
  const gate = await requireAdmin();
  if ("error" in gate) return NextResponse.json({ error: gate.error }, { status: gate.status });

  const body = await request.json().catch(() => null);
  if (!body?.key || typeof body.alt !== "string") {
    return NextResponse.json({ error: "Missing key or alt." }, { status: 400 });
  }

  const admin = createAdminClient();
  const { error } = await admin
    .from("media")
    .update({ alt: body.alt, updated_at: new Date().toISOString() })
    .eq("key", body.key);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}

import { createClient } from "@/lib/supabase/server";
import { mediaDefaults } from "@/lib/content-defaults";
import MediaEditor from "./MediaEditor";

export const metadata = { title: "FLOW · Photos" };
export const dynamic = "force-dynamic";

export default async function MediaPage() {
  const supabase = createClient();
  const overrides: Record<string, { url: string; alt: string; storage_path: string | null }> = {};
  if (supabase) {
    const { data } = await supabase.from("media").select("key,url,alt,storage_path");
    data?.forEach((row) => {
      overrides[row.key] = { url: row.url, alt: row.alt, storage_path: row.storage_path };
    });
  }

  const items = Object.entries(mediaDefaults).map(([key, def]) => ({
    key,
    defaultUrl: def.url,
    defaultAlt: def.alt,
    currentUrl: overrides[key]?.url ?? "",
    currentAlt: overrides[key]?.alt ?? "",
    storagePath: overrides[key]?.storage_path ?? null,
  }));

  return (
    <div>
      <h1 className="font-heading text-3xl mb-2">Photos</h1>
      <p className="body-text text-muted-foreground mb-8">
        Upload a replacement to swap any photo on the public site. Reset to fall back to the
        shipped default.
      </p>
      <MediaEditor items={items} />
    </div>
  );
}

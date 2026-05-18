import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import {
  textDefaults,
  mediaDefaults,
  retreatDefaults,
  type MediaDefault,
} from "@/lib/content-defaults";
import type { RetreatRow } from "@/lib/supabase/types";

export type SiteContent = {
  text: (key: string) => string;
  media: (key: string) => MediaDefault;
  textKeys: string[];
  mediaKeys: string[];
  overrides: {
    text: Record<string, string>;
    media: Record<string, MediaDefault>;
  };
};

// Cached for the duration of a single render — every component that calls
// getSiteContent() during the same request shares the result.
export const getSiteContent = cache(async (): Promise<SiteContent> => {
  const textOverrides: Record<string, string> = {};
  const mediaOverrides: Record<string, MediaDefault> = {};

  const supabase = createClient();
  if (supabase) {
    try {
      const [contentRes, mediaRes] = await Promise.all([
        supabase.from("site_content").select("key,value"),
        supabase.from("media").select("key,url,alt"),
      ]);

      contentRes.data?.forEach((row) => {
        if (row.value != null) textOverrides[row.key] = row.value;
      });
      mediaRes.data?.forEach((row) => {
        if (row.url) mediaOverrides[row.key] = { url: row.url, alt: row.alt ?? "" };
      });
    } catch {
      // Swallow — fall back to defaults so the public site never breaks.
    }
  }

  return {
    text: (key) => textOverrides[key] ?? textDefaults[key] ?? "",
    media: (key) =>
      mediaOverrides[key] ?? mediaDefaults[key] ?? { url: "/images/hero-jungle.jpg", alt: "" },
    textKeys: Object.keys(textDefaults),
    mediaKeys: Object.keys(mediaDefaults),
    overrides: { text: textOverrides, media: mediaOverrides },
  };
});

export const getRetreats = cache(async (): Promise<RetreatRow[]> => {
  const supabase = createClient();
  if (supabase) {
    try {
      const { data } = await supabase
        .from("retreats")
        .select("*")
        .order("display_order", { ascending: true });
      if (data && data.length > 0) return data;
    } catch {
      // fall through
    }
  }
  return retreatDefaults as RetreatRow[];
});

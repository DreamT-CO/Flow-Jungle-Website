"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { toast } from "sonner";

type Item = {
  key: string;
  defaultUrl: string;
  defaultAlt: string;
  currentUrl: string;
  currentAlt: string;
  storagePath: string | null;
};

export default function MediaEditor({ items }: { items: Item[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => (
        <MediaCard key={item.key} item={item} />
      ))}
    </div>
  );
}

function MediaCard({ item }: { item: Item }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [alt, setAlt] = useState(item.currentAlt || item.defaultAlt);
  const [busy, startTransition] = useTransition();
  const [uploading, setUploading] = useState(false);

  const displayUrl = item.currentUrl || item.defaultUrl;
  const customized = Boolean(item.currentUrl);

  async function upload() {
    const file = fileRef.current?.files?.[0];
    if (!file) {
      toast.error("Choose a file first.");
      return;
    }
    setUploading(true);
    try {
      const form = new FormData();
      form.set("key", item.key);
      form.set("alt", alt);
      form.set("file", file);
      const res = await fetch("/api/admin/media", { method: "POST", body: form });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Upload failed.");
      toast.success("Photo updated.");
      if (fileRef.current) fileRef.current.value = "";
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  function saveAlt() {
    startTransition(async () => {
      const res = await fetch("/api/admin/media", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: item.key, alt }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.error || "Could not save alt text.");
        return;
      }
      toast.success("Alt text saved.");
      router.refresh();
    });
  }

  function resetToDefault() {
    if (!customized) return;
    startTransition(async () => {
      const res = await fetch(`/api/admin/media?key=${encodeURIComponent(item.key)}`, {
        method: "DELETE",
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.error || "Could not reset.");
        return;
      }
      toast.success("Reverted to default photo.");
      router.refresh();
    });
  }

  return (
    <div className="border border-border p-4 bg-card/40 space-y-3">
      <div className="relative aspect-[4/3] bg-muted overflow-hidden">
        <Image
          src={displayUrl}
          alt={alt}
          fill
          sizes="(max-width: 640px) 100vw, 33vw"
          className="object-cover"
        />
      </div>
      <div>
        <p className="text-xs font-mono text-muted-foreground break-all">{item.key}</p>
        {customized && (
          <p className="text-[10px] uppercase tracking-widest text-primary mt-1">Customized</p>
        )}
      </div>
      <div>
        <label className="caption-text text-muted-foreground block mb-1">Alt text</label>
        <input
          type="text"
          value={alt}
          onChange={(e) => setAlt(e.target.value)}
          className="w-full bg-background border border-border px-2 py-1.5 body-text text-sm focus:outline-none focus:border-foreground"
        />
      </div>
      <div>
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          className="block w-full text-xs text-muted-foreground file:mr-3 file:py-1.5 file:px-3 file:border-0 file:bg-foreground file:text-background file:caption-text"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={upload}
          disabled={uploading || busy}
          className="caption-text bg-foreground text-background px-3 py-2 text-xs hover:bg-foreground/90 disabled:opacity-40"
        >
          {uploading ? "Uploading..." : "Upload"}
        </button>
        <button
          type="button"
          onClick={saveAlt}
          disabled={busy || uploading}
          className="caption-text border border-border px-3 py-2 text-xs hover:bg-muted disabled:opacity-40"
        >
          Save alt
        </button>
        <button
          type="button"
          onClick={resetToDefault}
          disabled={!customized || busy || uploading}
          className="caption-text border border-border px-3 py-2 text-xs hover:bg-muted disabled:opacity-40"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

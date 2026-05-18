"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { upsertRetreat, deleteRetreat, type RetreatInput } from "./actions";
import type { RetreatRow } from "@/lib/supabase/types";

type Row = RetreatRow & { _draft?: boolean };

export default function RetreatsEditor({ initial }: { initial: RetreatRow[] }) {
  const router = useRouter();
  const [rows, setRows] = useState<Row[]>(initial);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  function updateField<K extends keyof Row>(id: string, field: K, value: Row[K]) {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  }

  function addRow() {
    const id = `draft-${Date.now()}`;
    setRows((prev) => [
      ...prev,
      {
        id,
        name: "",
        dates: "",
        duration: "",
        focus: "",
        spots: 0,
        total: 0,
        display_order: prev.length + 1,
        _draft: true,
      },
    ]);
  }

  function save(row: Row) {
    setBusyId(row.id);
    startTransition(async () => {
      const input: RetreatInput = {
        id: row._draft ? undefined : row.id,
        name: row.name,
        dates: row.dates,
        duration: row.duration,
        focus: row.focus,
        spots: Number(row.spots) || 0,
        total: Number(row.total) || 0,
        display_order: Number(row.display_order) || 0,
      };
      const result = await upsertRetreat(input);
      if (!result.ok) {
        toast.error(result.error);
        setBusyId(null);
        return;
      }
      toast.success("Saved.");
      router.refresh();
      setBusyId(null);
    });
  }

  function remove(row: Row) {
    if (row._draft) {
      setRows((prev) => prev.filter((r) => r.id !== row.id));
      return;
    }
    if (!confirm("Delete this retreat?")) return;
    setBusyId(row.id);
    startTransition(async () => {
      const result = await deleteRetreat(row.id);
      if (!result.ok) {
        toast.error(result.error);
        setBusyId(null);
        return;
      }
      toast.success("Deleted.");
      router.refresh();
      setBusyId(null);
    });
  }

  return (
    <div className="space-y-4">
      {rows.map((row) => (
        <div key={row.id} className="border border-border p-4 bg-card/40 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Field label="Name">
              <input
                type="text"
                value={row.name}
                onChange={(e) => updateField(row.id, "name", e.target.value)}
                className="w-full bg-background border border-border px-3 py-2 body-text text-sm focus:outline-none focus:border-foreground"
              />
            </Field>
            <Field label="Focus">
              <input
                type="text"
                value={row.focus}
                onChange={(e) => updateField(row.id, "focus", e.target.value)}
                className="w-full bg-background border border-border px-3 py-2 body-text text-sm focus:outline-none focus:border-foreground"
              />
            </Field>
            <Field label="Dates (display string)">
              <input
                type="text"
                placeholder="April 12 – 18, 2026"
                value={row.dates}
                onChange={(e) => updateField(row.id, "dates", e.target.value)}
                className="w-full bg-background border border-border px-3 py-2 body-text text-sm focus:outline-none focus:border-foreground"
              />
            </Field>
            <Field label="Duration">
              <input
                type="text"
                placeholder="7 days"
                value={row.duration}
                onChange={(e) => updateField(row.id, "duration", e.target.value)}
                className="w-full bg-background border border-border px-3 py-2 body-text text-sm focus:outline-none focus:border-foreground"
              />
            </Field>
            <Field label="Spots remaining">
              <input
                type="number"
                min={0}
                value={row.spots}
                onChange={(e) => updateField(row.id, "spots", Number(e.target.value))}
                className="w-full bg-background border border-border px-3 py-2 body-text text-sm focus:outline-none focus:border-foreground"
              />
            </Field>
            <Field label="Total capacity">
              <input
                type="number"
                min={0}
                value={row.total}
                onChange={(e) => updateField(row.id, "total", Number(e.target.value))}
                className="w-full bg-background border border-border px-3 py-2 body-text text-sm focus:outline-none focus:border-foreground"
              />
            </Field>
            <Field label="Display order">
              <input
                type="number"
                value={row.display_order}
                onChange={(e) => updateField(row.id, "display_order", Number(e.target.value))}
                className="w-full bg-background border border-border px-3 py-2 body-text text-sm focus:outline-none focus:border-foreground"
              />
            </Field>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => save(row)}
              disabled={busyId === row.id}
              className="caption-text bg-foreground text-background px-4 py-2 hover:bg-foreground/90 disabled:opacity-40"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => remove(row)}
              disabled={busyId === row.id}
              className="caption-text border border-border px-4 py-2 hover:bg-muted disabled:opacity-40"
            >
              {row._draft ? "Discard" : "Delete"}
            </button>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addRow}
        className="caption-text border border-border px-4 py-2 hover:bg-muted"
      >
        + Add retreat
      </button>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="caption-text text-muted-foreground block mb-1">{label}</span>
      {children}
    </label>
  );
}

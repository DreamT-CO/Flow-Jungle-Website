"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { saveContent } from "./actions";

type Field = { key: string; defaultValue: string; currentValue: string };

export default function ContentEditor({ fields }: { fields: Field[] }) {
  return (
    <div className="space-y-6">
      {fields.map((f) => (
        <ContentField key={f.key} field={f} />
      ))}
    </div>
  );
}

function ContentField({ field }: { field: Field }) {
  const [value, setValue] = useState(field.currentValue || field.defaultValue);
  const initialValue = field.currentValue || field.defaultValue;
  const [pending, startTransition] = useTransition();

  const dirty = value !== initialValue;
  const isLong = field.defaultValue.length > 80 || field.defaultValue.includes("\n");

  function onSave() {
    startTransition(async () => {
      const result = await saveContent(field.key, value);
      if (result.ok) {
        toast.success("Saved.");
      } else {
        toast.error(result.error || "Could not save.");
      }
    });
  }

  function onReset() {
    setValue(field.defaultValue);
    startTransition(async () => {
      const result = await saveContent(field.key, "");
      if (result.ok) {
        toast.success("Reverted to default.");
      } else {
        toast.error(result.error || "Could not reset.");
      }
    });
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-[200px_1fr_auto] gap-3 md:gap-6 items-start">
      <div className="text-xs font-mono text-muted-foreground break-all">{field.key}</div>
      <div>
        {isLong ? (
          <textarea
            rows={Math.min(8, Math.max(3, value.split("\n").length + 1))}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full bg-card border border-border px-3 py-2 body-text text-sm focus:outline-none focus:border-foreground resize-y"
          />
        ) : (
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full bg-card border border-border px-3 py-2 body-text text-sm focus:outline-none focus:border-foreground"
          />
        )}
      </div>
      <div className="flex md:flex-col gap-2 shrink-0">
        <button
          type="button"
          onClick={onSave}
          disabled={!dirty || pending}
          className="caption-text bg-foreground text-background px-4 py-2 hover:bg-foreground/90 transition-colors disabled:opacity-40"
        >
          {pending ? "..." : "Save"}
        </button>
        <button
          type="button"
          onClick={onReset}
          disabled={pending}
          className="caption-text border border-border px-4 py-2 hover:bg-muted transition-colors disabled:opacity-40"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

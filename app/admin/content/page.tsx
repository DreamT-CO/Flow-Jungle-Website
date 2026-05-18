import { createClient } from "@/lib/supabase/server";
import { textDefaults } from "@/lib/content-defaults";
import ContentEditor from "./ContentEditor";

export const metadata = { title: "FLOW · Site Text" };
export const dynamic = "force-dynamic";

const sections: { id: string; label: string; prefix: string }[] = [
  { id: "index", label: "Home page", prefix: "index." },
  { id: "about", label: "About page", prefix: "about." },
  { id: "bungalows", label: "Bungalows page", prefix: "bungalow" },
  { id: "experiences", label: "Experiences page", prefix: "experience" },
  { id: "gallery", label: "Gallery & booking", prefix: "gallery." },
  { id: "footer", label: "Footer & contact", prefix: "footer." },
];

function groupKeys() {
  const groups: Record<string, string[]> = Object.fromEntries(sections.map((s) => [s.id, []]));
  const used = new Set<string>();
  for (const section of sections) {
    for (const key of Object.keys(textDefaults)) {
      if (used.has(key)) continue;
      if (key.startsWith(section.prefix)) {
        groups[section.id].push(key);
        used.add(key);
      }
    }
  }
  const orphans = Object.keys(textDefaults).filter((k) => !used.has(k));
  if (orphans.length) groups[sections[sections.length - 1].id].push(...orphans);
  return groups;
}

export default async function ContentPage() {
  const supabase = createClient();
  const overrides: Record<string, string> = {};
  if (supabase) {
    const { data } = await supabase.from("site_content").select("key,value");
    data?.forEach((row) => {
      overrides[row.key] = row.value;
    });
  }

  const groups = groupKeys();

  return (
    <div>
      <h1 className="font-heading text-3xl mb-2">Site text</h1>
      <p className="body-text text-muted-foreground mb-8">
        Edit any field below. Empty fields fall back to the default copy that ships with the app.
      </p>

      <div className="space-y-10">
        {sections.map((section) => (
          <section key={section.id}>
            <h2 className="font-heading text-xl mb-4 border-b border-border pb-2">
              {section.label}
            </h2>
            <ContentEditor
              fields={groups[section.id].map((key) => ({
                key,
                defaultValue: textDefaults[key],
                currentValue: overrides[key] ?? "",
              }))}
            />
          </section>
        ))}
      </div>
    </div>
  );
}

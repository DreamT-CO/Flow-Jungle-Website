import { createClient } from "@/lib/supabase/server";
import { retreatDefaults } from "@/lib/content-defaults";
import RetreatsEditor from "./RetreatsEditor";

export const metadata = { title: "FLOW · Retreats" };
export const dynamic = "force-dynamic";

export default async function RetreatsPage() {
  const supabase = createClient();
  let retreats = retreatDefaults;
  if (supabase) {
    const { data } = await supabase
      .from("retreats")
      .select("*")
      .order("display_order", { ascending: true });
    if (data && data.length > 0) retreats = data;
  }

  return (
    <div>
      <h1 className="font-heading text-3xl mb-2">Retreats</h1>
      <p className="body-text text-muted-foreground mb-8">
        Each row is shown in the “Upcoming Retreats” section on the home and experiences pages.
        “Spots” is the number remaining; once it hits zero the retreat shows as full.
      </p>
      <RetreatsEditor initial={retreats} />
    </div>
  );
}

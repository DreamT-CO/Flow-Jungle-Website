import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/supabase/env";
import SignOutButton from "./SignOutButton";

const navItems = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/content", label: "Site Text" },
  { href: "/admin/media", label: "Photos" },
  { href: "/admin/retreats", label: "Retreats" },
  { href: "/admin/bookings", label: "Bookings" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!supabaseConfigured) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8 text-center bg-background">
        <div className="max-w-md">
          <h1 className="font-heading text-2xl mb-4">Supabase not configured</h1>
          <p className="body-text text-muted-foreground">
            Set <code className="font-mono text-sm">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
            <code className="font-mono text-sm">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in your env
            to enable the admin CRM. See the README for setup instructions.
          </p>
        </div>
      </div>
    );
  }

  return <AdminShell>{children}</AdminShell>;
}

async function AdminShell({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  if (!supabase) redirect("/admin/login");

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // /admin/login renders without the shell — pass-through if no user.
  if (!user) return <>{children}</>;

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, email")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center p-8 text-center bg-background">
        <div className="max-w-md">
          <h1 className="font-heading text-2xl mb-4">No admin access</h1>
          <p className="body-text text-muted-foreground mb-6">
            You're signed in as <strong>{profile?.email ?? user.email}</strong>, but this account
            doesn't have admin permissions yet. Ask an existing admin to promote you, or run the
            SQL from the README against your Supabase project.
          </p>
          <SignOutButton />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card/40 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-4 flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link href="/admin" className="font-heading text-xl tracking-[0.2em]">
            FLOW · CRM
          </Link>
          <nav className="flex flex-wrap items-center gap-4 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-3 text-xs text-muted-foreground">
            <span className="hidden sm:inline">{profile?.email ?? user.email}</span>
            <SignOutButton />
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 sm:px-8 py-10">{children}</main>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const errorMessages: Record<string, string> = {
  not_admin: "That account is signed in but has no admin role.",
};

export default function LoginForm({
  redirectTo,
  initialError,
}: {
  redirectTo?: string;
  initialError?: string;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(
    initialError ? errorMessages[initialError] ?? null : null,
  );

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      if (signInError) {
        setError(signInError.message);
        return;
      }
      router.push(redirectTo && redirectTo.startsWith("/admin") ? redirectTo : "/admin");
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div>
        <label className="caption-text text-muted-foreground block mb-2">Email</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          className="w-full bg-transparent border-b border-border pb-2 body-text focus:outline-none focus:border-foreground transition-colors"
        />
      </div>
      <div>
        <label className="caption-text text-muted-foreground block mb-2">Password</label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          className="w-full bg-transparent border-b border-border pb-2 body-text focus:outline-none focus:border-foreground transition-colors"
        />
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="caption-text bg-foreground text-background px-8 py-3 w-full hover:bg-foreground/90 transition-colors disabled:opacity-50"
      >
        {submitting ? "Signing in..." : "Sign in"}
      </button>
      <p className="text-xs text-muted-foreground text-center">
        Need access? An existing admin must invite or promote you in Supabase.
      </p>
    </form>
  );
}

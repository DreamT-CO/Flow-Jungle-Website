import LoginForm from "./LoginForm";

export const metadata = { title: "FLOW · Admin Sign In" };

export default function LoginPage({
  searchParams,
}: {
  searchParams: { redirectTo?: string; error?: string };
}) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-background">
      <div className="w-full max-w-sm">
        <h1 className="font-heading text-3xl tracking-[0.2em] text-center mb-2">FLOW</h1>
        <p className="caption-text text-muted-foreground text-center mb-10">CRM Admin</p>
        <LoginForm redirectTo={searchParams.redirectTo} initialError={searchParams.error} />
      </div>
    </div>
  );
}

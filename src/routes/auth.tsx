import { createFileRoute, useRouter, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { TrendzLogo } from "@/components/TrendzLogo";
import { ArrowLeft, Mail, Lock, User as UserIcon, Loader2 } from "lucide-react";
import { z } from "zod";

const search = z.object({ mode: z.enum(["signin", "signup"]).optional() });

export const Route = createFileRoute("/auth")({
  validateSearch: (s) => search.parse(s),
  head: () => ({ meta: [{ title: "Sign in — Trendz" }, { name: "description", content: "Sign in to Trendz to save and publish your sparks." }] }),
  component: AuthPage,
});

function AuthPage() {
  const { mode = "signin" } = Route.useSearch();
  const router = useRouter();
  const { signIn, signUp } = useAuth();
  const [tab, setTab] = useState<"signin" | "signup">(mode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null); setBusy(true);
    try {
      if (tab === "signin") await signIn(email, password);
      else await signUp(name || email.split("@")[0], email, password);
      router.navigate({ to: "/" });
    } catch (e) {
      setErr((e as Error).message);
    } finally { setBusy(false); }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="px-6 py-5">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> Back home
        </Link>
      </div>
      <div className="flex-1 grid place-items-center px-6 pb-16">
        <div className="w-full max-w-md">
          <div className="flex justify-center mb-6"><TrendzLogo size={36} /></div>
          <h1 className="text-3xl font-bold text-center">
            {tab === "signin" ? "Welcome back" : "Create your Trendz"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground text-center">
            {tab === "signin" ? "Sign in to keep building." : "Join makers shipping in minutes."}
          </p>

          <div className="mt-8 rounded-3xl border border-border bg-card/80 backdrop-blur-xl shadow-[var(--shadow-card)] p-2">
            <div className="grid grid-cols-2 p-1 rounded-2xl bg-background/60">
              {(["signin", "signup"] as const).map(t => (
                <button
                  key={t}
                  onClick={() => { setTab(t); setErr(null); }}
                  className={`rounded-xl py-2 text-sm font-medium transition ${tab === t ? "bg-card text-foreground shadow" : "text-muted-foreground"}`}
                >
                  {t === "signin" ? "Sign in" : "Sign up"}
                </button>
              ))}
            </div>
            <form onSubmit={submit} className="p-5 space-y-3">
              {tab === "signup" && (
                <Field icon={<UserIcon className="size-4" />} placeholder="Your name" value={name} onChange={setName} />
              )}
              <Field icon={<Mail className="size-4" />} placeholder="you@trend.io" value={email} onChange={setEmail} type="email" required />
              <Field icon={<Lock className="size-4" />} placeholder="Password" value={password} onChange={setPassword} type="password" required />
              {err && <p className="text-sm text-destructive">{err}</p>}
              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-xl bg-gradient-brand text-brand-foreground py-2.5 text-sm font-semibold disabled:opacity-50 inline-flex items-center justify-center gap-2 shadow-[var(--shadow-glow)]"
              >
                {busy && <Loader2 className="size-4 animate-spin" />}
                {tab === "signin" ? "Sign in" : "Create account"}
              </button>
              <p className="text-[11px] text-muted-foreground text-center pt-2">
                By continuing, you agree to our <Link to="/terms" className="underline">Terms</Link> and <Link to="/privacy" className="underline">Privacy</Link>.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ icon, ...p }: { icon: React.ReactNode; placeholder: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean }) {
  return (
    <label className="flex items-center gap-2 rounded-xl border border-border bg-background/40 px-3 py-2.5 focus-within:border-brand/60 transition">
      <span className="text-muted-foreground">{icon}</span>
      <input
        type={p.type ?? "text"}
        value={p.value}
        onChange={(e) => p.onChange(e.target.value)}
        placeholder={p.placeholder}
        required={p.required}
        className="flex-1 bg-transparent outline-none text-sm"
      />
    </label>
  );
}

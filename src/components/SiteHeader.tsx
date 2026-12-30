import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import { TrendzLogo } from "./TrendzLogo";
import { useAuth } from "@/lib/auth";
import { useState } from "react";
import { LogOut, User as UserIcon, Menu, X } from "lucide-react";

const NAV = [
  { to: "/community", label: "Community" },
  { to: "/templates", label: "Templates" },
  { to: "/enterprise", label: "Enterprise" },
  { to: "/pricing", label: "Pricing" },
] as const;

export function SiteHeader() {
  const { user, signOut } = useAuth();
  const router = useRouter();
  const path = useRouterState({ select: s => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/85 border-b-[1.5px] border-foreground">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link to="/" className="shrink-0"><TrendzLogo /></Link>
        <nav className="hidden md:flex items-center gap-7 text-sm font-mono uppercase tracking-[0.16em]" style={{ fontFamily: "var(--font-mono)" }}>
          {NAV.map(n => (
            <Link
              key={n.to}
              to={n.to}
              className={`text-xs transition hover:text-foreground ${path === n.to ? "text-foreground underline underline-offset-[6px] decoration-[color:var(--lime)] decoration-[3px]" : "text-muted-foreground"}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setMenu(v => !v)}
                className="inline-flex items-center gap-2 rounded-sm border-[1.5px] border-foreground bg-card px-3 py-1.5 text-sm hover:bg-foreground hover:text-background transition"
              >
                <span className="grid place-items-center size-6 rounded-sm bg-foreground text-background text-xs font-bold">
                  {user.name[0]?.toUpperCase()}
                </span>
                <span className="hidden sm:inline">{user.name.split(" ")[0]}</span>
              </button>
              {menu && (
                <div className="absolute right-0 mt-2 w-56 rounded-sm border-[1.5px] border-foreground bg-card shadow-[4px_4px_0_var(--ink)] p-1 z-50">
                  <div className="px-3 py-2 text-xs text-muted-foreground border-b border-foreground/20">
                    {user.email}
                  </div>
                  <Link to="/" onClick={() => setMenu(false)} className="flex items-center gap-2 rounded-sm px-3 py-2 text-sm hover:bg-accent">
                    <UserIcon className="size-4" /> My projects
                  </Link>
                  <button
                    onClick={() => { signOut(); setMenu(false); router.navigate({ to: "/" }); }}
                    className="w-full flex items-center gap-2 rounded-sm px-3 py-2 text-sm hover:bg-accent text-left"
                  >
                    <LogOut className="size-4" /> Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/auth" search={{ mode: "signin" }} className="hidden sm:inline-block text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground px-3 py-2 font-mono" style={{ fontFamily: "var(--font-mono)" }}>
                Log in
              </Link>
              <Link
                to="/auth"
                search={{ mode: "signup" }}
                className="rounded-sm bg-foreground text-background border-[1.5px] border-foreground px-4 py-2 text-xs font-semibold uppercase tracking-wider hover:bg-[color:var(--lime)] hover:text-foreground transition font-mono"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                Get started
              </Link>
            </>
          )}
          <button onClick={() => setOpen(v => !v)} className="md:hidden inline-flex size-9 items-center justify-center rounded-sm hover:bg-accent">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t-[1.5px] border-foreground bg-background/95">
          <nav className="px-6 py-3 flex flex-col gap-1">
            {NAV.map(n => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-sm px-3 py-2 text-sm hover:bg-accent">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

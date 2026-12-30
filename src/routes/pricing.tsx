import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Check } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({ meta: [{ title: "Pricing — Trendz" }, { name: "description", content: "Simple, trendy pricing for makers and teams." }] }),
  component: PricingPage,
});

const PLANS = [
  { name: "Spark", price: "$0", tagline: "For curious makers", features: ["3 projects", "Public publishing", "Community support"], cta: "Start free", to: "/auth", search: { mode: "signup" as const } },
  { name: "Studio", price: "$19", tagline: "For shipping makers", features: ["Unlimited projects", "Private publishing", "Custom domains", "Priority builds"], featured: true, cta: "Try Studio", to: "/auth", search: { mode: "signup" as const } },
  { name: "Crew", price: "$49", tagline: "For small teams", features: ["Everything in Studio", "Team workspace", "Shared templates", "SSO"], cta: "Start trial", to: "/auth", search: { mode: "signup" as const } },
];

function PricingPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-10 text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Pricing that <span className="text-gradient-brand">grows with you</span></h1>
        <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Start free. Upgrade when your sparks turn into a habit.</p>
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PLANS.map(p => (
            <div key={p.name} className={`relative rounded-3xl border bg-card/60 p-6 ${p.featured ? "border-brand shadow-[var(--shadow-glow)]" : "border-border"}`}>
              {p.featured && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-brand text-brand-foreground text-[10px] font-bold uppercase tracking-wider px-3 py-1">Most loved</span>}
              <h3 className="font-semibold text-lg">{p.name}</h3>
              <p className="text-sm text-muted-foreground">{p.tagline}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-4xl font-bold">{p.price}</span>
                <span className="text-sm text-muted-foreground">/mo</span>
              </div>
              <ul className="mt-5 space-y-2 text-sm">
                {p.features.map(f => (
                  <li key={f} className="flex items-center gap-2"><Check className="size-4 text-brand" /> {f}</li>
                ))}
              </ul>
              <Link
                to={p.to}
                search={p.search}
                className={`mt-6 inline-flex w-full justify-center rounded-full px-4 py-2.5 text-sm font-semibold transition ${p.featured ? "bg-gradient-brand text-brand-foreground" : "border border-border hover:border-brand/60"}`}
              >
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}

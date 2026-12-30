import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Shield, Users, Zap, Lock } from "lucide-react";

export const Route = createFileRoute("/enterprise")({
  head: () => ({ meta: [{ title: "Enterprise — Trendz" }, { name: "description", content: "Trendz for teams that need control, security, and scale." }] }),
  component: EnterprisePage,
});

const FEATURES = [
  { icon: Shield, title: "SOC 2 ready", body: "Independent audits, encrypted at rest and in flight." },
  { icon: Users, title: "Team workspaces", body: "Shared templates, roles, and audit trails." },
  { icon: Zap, title: "Priority builds", body: "Dedicated capacity so previews never queue." },
  { icon: Lock, title: "SSO & SCIM", body: "SAML, Okta, Google Workspace — provisioned for you." },
];

function EnterprisePage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-12 text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Trendz for <span className="text-gradient-brand">teams</span></h1>
        <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Ship faster together, with the controls security and legal will actually approve.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="mailto:sales@trendz.app" className="rounded-full bg-gradient-brand text-brand-foreground px-5 py-2.5 text-sm font-semibold shadow-[var(--shadow-glow)]">Talk to sales</a>
          <Link to="/pricing" className="rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:border-brand/60">See pricing</Link>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FEATURES.map(f => (
            <div key={f.title} className="rounded-2xl border border-border bg-card/60 p-6">
              <f.icon className="size-5 text-brand mb-3" />
              <h3 className="font-semibold">{f.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{f.body}</p>
            </div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}

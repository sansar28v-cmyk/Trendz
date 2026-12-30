import { createFileRoute, useRouter } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TEMPLATES } from "@/lib/templates";
import { createProject } from "@/lib/projects";
import { useAuth } from "@/lib/auth";
import { ArrowUpRight, LayoutTemplate } from "lucide-react";

export const Route = createFileRoute("/templates")({
  head: () => ({ meta: [{ title: "Templates — Trendz" }, { name: "description", content: "Browse Trendz templates and remix one in a click." }] }),
  component: TemplatesPage,
});

function TemplatesPage() {
  const router = useRouter();
  const { user } = useAuth();
  function remix(prompt: string) {
    const p = createProject({ prompt, visibility: "public", ownerId: user?.id ?? null });
    router.navigate({ to: "/project/$id", params: { id: p.id } });
  }
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-6 pt-16 pb-8">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
          <LayoutTemplate className="size-4" /><span>Trendz templates</span>
        </div>
        <h1 className="mt-3 text-4xl md:text-5xl font-bold">Pick a vibe. Make it yours.</h1>
        <p className="mt-3 text-muted-foreground max-w-xl">Every template is a launchpad. Click remix and Trendz spins up your own version, ready to edit.</p>
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TEMPLATES.map(t => (
            <button
              key={t.slug}
              onClick={() => remix(t.prompt)}
              className="group text-left rounded-2xl border border-border bg-card/60 p-5 hover:border-brand/60 hover:-translate-y-0.5 transition-all"
            >
              <div className={`relative h-36 rounded-xl mb-4 overflow-hidden bg-gradient-to-br ${t.hue} border border-border flex items-center justify-center`}>
                <span className="text-6xl opacity-90">{t.emoji}</span>
                <span className="absolute top-2 left-2 rounded-full bg-background/70 backdrop-blur px-2 py-0.5 text-[10px] uppercase tracking-wider">{t.tag}</span>
              </div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold">{t.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{t.desc}</p>
                </div>
                <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-brand transition" />
              </div>
            </button>
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}

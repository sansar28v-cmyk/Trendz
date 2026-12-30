import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { loadProjects } from "@/lib/projects";
import { useEffect, useState } from "react";
import { Flame, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/community")({
  head: () => ({ meta: [{ title: "Community — Trendz" }, { name: "description", content: "See what makers are shipping with Trendz this week." }] }),
  component: CommunityPage,
});

function CommunityPage() {
  const [projects, setProjects] = useState<ReturnType<typeof loadProjects>>([]);
  useEffect(() => { setProjects(loadProjects().filter(p => p.visibility === "public")); }, []);

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-6 pt-20 pb-10">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
          <Flame className="size-4 text-brand" /><span>Community grid</span>
        </div>
        <h1 className="mt-3 text-4xl md:text-5xl font-bold">What makers shipped today</h1>
        <p className="mt-3 text-muted-foreground max-w-xl">Public sparks from across Trendz. Remix, fork, or just admire.</p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        {projects.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border bg-card/30 p-16 text-center">
            <h3 className="font-semibold text-lg">Nothing public yet</h3>
            <p className="mt-1 text-sm text-muted-foreground max-w-sm mx-auto">When you publish a Trendz project as Public, it shows up here. Be the first this week.</p>
            <Link to="/" className="mt-5 inline-flex rounded-full bg-gradient-brand text-brand-foreground px-5 py-2.5 text-sm font-semibold">Start a project</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map(p => (
              <Link key={p.id} to="/project/$id" params={{ id: p.id }} className="group rounded-2xl border border-border bg-card/60 p-5 hover:border-brand/60 hover:-translate-y-0.5 transition-all">
                <div className={`h-32 rounded-xl mb-4 flex items-center justify-center text-5xl bg-gradient-to-br ${p.hue ?? "from-fuchsia-500/40 to-cyan-400/30"} border border-border`}>
                  <span>{p.emoji ?? "✦"}</span>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-semibold truncate">{p.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{new Date(p.createdAt).toLocaleDateString()}</p>
                  </div>
                  <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-brand transition" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
      <SiteFooter />
    </div>
  );
}

import { createFileRoute, useRouter, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useAuth } from "@/lib/auth";
import { createProject, deleteProject, loadProjects, type Project } from "@/lib/projects";
import { TEMPLATES } from "@/lib/templates";
import {
  ArrowUpRight, Sparkles, Image as ImageIcon, Paperclip, Globe, Lock, Plus,
  Search, Eye, Flame, LayoutTemplate, Trash2, Zap, Users, TrendingUp,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Trendz — Build something trendy" },
      { name: "description", content: "Describe an idea, Trendz builds it. A fresh way to ship apps in minutes." },
    ],
  }),
  component: Home,
});

function Home() {
  const router = useRouter();
  const { user } = useAuth();
  const [prompt, setPrompt] = useState("");
  const [visibility, setVisibility] = useState<"public" | "private">("public");
  const [recent, setRecent] = useState<Project[]>([]);
  const [query, setQuery] = useState("");
  const [creating, setCreating] = useState(false);

  useEffect(() => { setRecent(loadProjects()); }, []);

  function handleCreate() {
    const text = prompt.trim();
    if (!text || creating) return;
    setCreating(true);
    const p = createProject({ prompt: text, visibility, ownerId: user?.id ?? null });
    setTimeout(() => router.navigate({ to: "/project/$id", params: { id: p.id } }), 120);
  }

  function handleDelete(id: string) {
    deleteProject(id);
    setRecent(loadProjects());
  }

  const filteredRecent = useMemo(
    () => recent.filter(r => r.title.toLowerCase().includes(query.toLowerCase())),
    [recent, query]
  );

  return (
    <div className="min-h-screen">
      <SiteHeader />

      {/* Marquee ticker */}
      <div className="border-y border-foreground/15 bg-foreground text-background overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap py-2 text-xs font-mono uppercase tracking-[0.2em]" style={{ fontFamily: "var(--font-mono)" }}>
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex shrink-0 items-center gap-10 pr-10">
              <span>● Issue №26</span>
              <span>Trendz Studio · Beta</span>
              <span>184,302 apps shipped</span>
              <span>Made by makers</span>
              <span>Est. 2026</span>
              <span>● Issue №26</span>
              <span>Trendz Studio · Beta</span>
              <span>184,302 apps shipped</span>
              <span>Made by makers</span>
              <span>Est. 2026</span>
            </div>
          ))}
        </div>
      </div>

      {/* Hero — editorial split */}
      <section className="relative mx-auto max-w-7xl px-6 pt-16 pb-10">
        <div className="grid grid-cols-12 gap-6 items-end">
          <div className="col-span-12 md:col-span-2 text-[11px] uppercase tracking-[0.22em] text-muted-foreground font-mono" style={{ fontFamily: "var(--font-mono)" }}>
            <div>Vol. 01</div>
            <div className="mt-1">Friday, Jun 19</div>
            <div className="mt-1">By Sandeep</div>
          </div>
          <div className="col-span-12 md:col-span-8">
            <h1 className="text-[clamp(3rem,9vw,8rem)] leading-[0.92] font-normal">
              Build something{" "}
              <span className="text-gradient-brand">trendy</span>{" "}
              <span className="inline-block align-middle">
                <span className="hl-lime">today</span>
              </span>
              .
            </h1>
          </div>
          <div className="col-span-12 md:col-span-2 text-sm text-muted-foreground md:text-right">
            <p className="leading-snug">Type a sentence. <br/>Trendz drafts the app, <br/>the look, the words.</p>
          </div>
        </div>

        {/* Prompt box — brutalist stamp */}
        <div className="mt-12 mx-auto max-w-3xl">
          <div className="rounded-md bg-card border-[1.5px] border-foreground p-2 animate-pulse-glow">
            <div className="flex items-center justify-between px-3 pt-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-mono" style={{ fontFamily: "var(--font-mono)" }}>
              <span className="inline-flex items-center gap-2">
                <span className="inline-block size-1.5 rounded-full bg-[color:var(--lime)] animate-ticker" />
                Brief
              </span>
              <span>{prompt.length}/600</span>
            </div>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value.slice(0, 600))}
              onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleCreate(); }}
              placeholder="A portfolio that feels like a vinyl record sleeve…"
              className="w-full resize-none bg-transparent px-4 py-4 text-lg outline-none placeholder:text-muted-foreground min-h-[112px]"
              style={{ fontFamily: "var(--font-display)" }}
            />
            <div className="flex items-center justify-between border-t-[1.5px] border-foreground/80 px-2 pt-2">
              <div className="flex items-center gap-1 text-muted-foreground">
                <IconBtn title="Attach"><Plus className="size-4" /></IconBtn>
                <IconBtn title="Image"><ImageIcon className="size-4" /></IconBtn>
                <IconBtn title="File"><Paperclip className="size-4" /></IconBtn>
                <button
                  onClick={() => setVisibility(v => v === "public" ? "private" : "public")}
                  className="ml-1 inline-flex items-center gap-1.5 rounded-sm border border-foreground/60 px-2.5 py-1 text-[11px] uppercase tracking-wider hover:bg-foreground hover:text-background transition font-mono"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {visibility === "public" ? <Globe className="size-3.5" /> : <Lock className="size-3.5" />}
                  {visibility}
                </button>
              </div>
              <button
                onClick={handleCreate}
                disabled={!prompt.trim() || creating}
                className="inline-flex items-center gap-2 rounded-sm bg-foreground text-background px-5 py-2.5 text-sm font-semibold uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[color:var(--lime)] hover:text-foreground transition"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {creating ? "Sparking" : "Run brief"} <ArrowUpRight className="size-4" />
              </button>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {[
              "A retro arcade landing page",
              "Habit tracker with streaks",
              "AI recipe generator",
              "Indie band EPK",
            ].map(s => (
              <button
                key={s}
                onClick={() => setPrompt(s)}
                className="rounded-full border border-foreground/30 bg-transparent px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:border-foreground hover:bg-[color:var(--lime)]/40 transition"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Stats strip — masthead style */}
        <div className="mt-20 grid grid-cols-3 gap-0 border-y-[1.5px] border-foreground">
          {[
            { label: "Apps shipped", value: "184K", icon: Zap },
            { label: "Makers building", value: "27K", icon: Users },
            { label: "Trending this week", value: "+12%", icon: TrendingUp },
          ].map((s, i) => (
            <div key={i} className={`p-6 ${i < 2 ? "border-r-[1.5px] border-foreground" : ""}`}>
              <s.icon className="size-4 mb-3" />
              <div className="text-5xl" style={{ fontFamily: "var(--font-display)" }}>{s.value}</div>
              <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground font-mono" style={{ fontFamily: "var(--font-mono)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Recently created */}
      <Section id="recent" icon={<Eye className="size-4" />} eyebrow="Recently created" title="Your latest sparks">
        <div className="mb-5 flex items-center justify-between gap-2">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search yours…"
              className="w-full rounded-sm border border-foreground/30 bg-transparent pl-9 pr-3 py-2 text-sm outline-none focus:border-foreground"
            />
          </div>
        </div>
        {filteredRecent.length === 0 ? (
          <EmptyState
            title="Nothing here yet"
            body="Drop a brief above and your fresh project lands here. Each spark gets its own page."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecent.map(p => <ProjectCard key={p.id} p={p} onDelete={() => handleDelete(p.id)} />)}
          </div>
        )}
      </Section>

      {/* Most visited today */}
      <Section id="community" icon={<Flame className="size-4" />} eyebrow="Most visited today" title="Hot off the community grid">
        <EmptyState
          title="The board is fresh today"
          body="No projects trending yet. Be the first — publish something and own the day."
          ctaLabel="Browse community"
          ctaTo="/community"
        />
      </Section>

      {/* Templates */}
      <Section id="templates" icon={<LayoutTemplate className="size-4" />} eyebrow="Trendz templates" title="Remix a starting point in one click">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEMPLATES.slice(0, 6).map(t => (
            <button
              key={t.slug}
              onClick={() => { setPrompt(t.prompt); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="group text-left card-stamp card-stamp-hover rounded-md p-5"
            >
              <div className={`relative h-36 rounded-sm mb-4 overflow-hidden bg-gradient-to-br ${t.hue} border-[1.5px] border-foreground flex items-center justify-center`}>
                <span className="text-6xl opacity-90">{t.emoji}</span>
                <span className="absolute top-2 left-2 rounded-sm bg-foreground text-background px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] font-mono" style={{ fontFamily: "var(--font-mono)" }}>{t.tag}</span>
              </div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl" style={{ fontFamily: "var(--font-display)" }}>{t.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{t.desc}</p>
                </div>
                <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-foreground transition" />
              </div>
            </button>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/templates" className="inline-flex items-center gap-2 rounded-sm border-[1.5px] border-foreground bg-card px-5 py-2.5 text-sm font-semibold uppercase tracking-wider hover:bg-foreground hover:text-background transition font-mono" style={{ fontFamily: "var(--font-mono)" }}>
            Browse all templates <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </Section>

      <SiteFooter />
    </div>
  );
}

function IconBtn({ children, title }: { children: React.ReactNode; title?: string }) {
  return (
    <button title={title} className="inline-flex items-center justify-center size-9 rounded-full hover:bg-accent transition">{children}</button>
  );
}

export function Section({ id, icon, eyebrow, title, children }: { id?: string; icon: React.ReactNode; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-10 flex items-end justify-between gap-6 border-b-[1.5px] border-foreground pb-4">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-muted-foreground font-mono" style={{ fontFamily: "var(--font-mono)" }}>
            {icon}<span>{eyebrow}</span>
          </div>
          <h2 className="mt-2 text-4xl md:text-5xl">{title}</h2>
        </div>
      </div>
      {children}
    </section>
  );
}

export function EmptyState({ title, body, ctaLabel, ctaTo }: { title: string; body: string; ctaLabel?: string; ctaTo?: string }) {
  return (
    <div className="rounded-md border-[1.5px] border-dashed border-foreground/50 bg-card/40 p-12 text-center">
      <div className="mx-auto mb-4 grid size-12 place-items-center rounded-sm bg-foreground text-background">
        <Sparkles className="size-5" />
      </div>
      <h3 className="text-2xl" style={{ fontFamily: "var(--font-display)" }}>{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground max-w-sm mx-auto">{body}</p>
      {ctaLabel && ctaTo && (
        <Link to={ctaTo} className="mt-5 inline-flex rounded-sm border-[1.5px] border-foreground bg-card px-4 py-2 text-xs font-semibold uppercase tracking-wider hover:bg-foreground hover:text-background transition font-mono" style={{ fontFamily: "var(--font-mono)" }}>
          {ctaLabel}
        </Link>
      )}
    </div>
  );
}

function ProjectCard({ p, onDelete }: { p: Project; onDelete: () => void }) {
  return (
    <div className="group relative card-stamp card-stamp-hover rounded-md p-5">
      <Link to="/project/$id" params={{ id: p.id }} className="block">
        <div className={`h-32 rounded-sm mb-4 flex items-center justify-center text-5xl bg-gradient-to-br ${p.hue ?? "from-amber-200 to-rose-200"} border-[1.5px] border-foreground`}>
          <span>{p.emoji ?? "✦"}</span>
        </div>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-xl truncate" style={{ fontFamily: "var(--font-display)" }}>{p.title}</h3>
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mt-1 font-mono" style={{ fontFamily: "var(--font-mono)" }}>
              {new Date(p.createdAt).toLocaleDateString()} · {p.visibility}
            </p>
          </div>
          <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-foreground transition" />
        </div>
      </Link>
      <button
        onClick={onDelete}
        title="Delete"
        className="absolute top-3 right-3 grid place-items-center size-8 rounded-sm bg-background border-[1.5px] border-foreground opacity-0 group-hover:opacity-100 hover:bg-destructive hover:text-destructive-foreground transition"
      >
        <Trash2 className="size-3.5" />
      </button>
    </div>
  );
}

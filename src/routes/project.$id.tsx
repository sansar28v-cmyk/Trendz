import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { getProject, type Project } from "@/lib/projects";
import { ArrowLeft, Share2, Globe, Sparkles, Check, Loader2, Code2, Eye, RefreshCw, Send } from "lucide-react";

export const Route = createFileRoute("/project/$id")({
  head: ({ params }) => ({ meta: [{ title: `Project — Trendz` }, { name: "description", content: `Trendz project ${params.id}` }] }),
  component: ProjectBuilder,
});

const STEPS = [
  "Reading your prompt",
  "Designing layout & palette",
  "Generating components",
  "Wiring interactions",
  "Polishing micro-details",
  "Deploying preview",
];

function ProjectBuilder() {
  const { id } = Route.useParams();
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [messages, setMessages] = useState<{ role: "you" | "trendz"; text: string }[]>([]);
  const [input, setInput] = useState("");
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const p = getProject(id);
    if (!p) { router.navigate({ to: "/" }); return; }
    setProject(p);
    setMessages([
      { role: "you", text: p.prompt },
      { role: "trendz", text: "On it. Sketching layout, picking palette, and wiring it up — preview lands in a few seconds." },
    ]);
  }, [id, router]);

  useEffect(() => {
    if (!project || done) return;
    if (step >= STEPS.length) { setDone(true); return; }
    const t = setTimeout(() => setStep(s => s + 1), 650);
    return () => clearTimeout(t);
  }, [step, project, done]);

  useEffect(() => { logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" }); }, [messages]);

  const generatedCode = useMemo(() => project ? buildCode(project) : "", [project]);
  const previewDoc = useMemo(() => project ? buildPreview(project) : "", [project]);

  if (!project) return null;

  function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setMessages(m => [...m, { role: "you", text }, { role: "trendz", text: replyTo(text) }]);
    setInput("");
  }

  function copyShareLink() {
    const url = `${window.location.origin}/project/${project!.id}`;
    navigator.clipboard?.writeText(url);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <div className="border-b border-border bg-background/60 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link to="/" className="grid place-items-center size-8 rounded-full hover:bg-accent text-muted-foreground">
              <ArrowLeft className="size-4" />
            </Link>
            <div className="min-w-0">
              <div className="truncate font-semibold text-sm">{project.title}</div>
              <div className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                <Globe className="size-3" /> {project.visibility} · {new Date(project.createdAt).toLocaleString()}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={copyShareLink} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs hover:border-brand/60">
              <Share2 className="size-3.5" /> Share
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand text-brand-foreground px-3 py-1.5 text-xs font-semibold">
              Publish
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-0">
        {/* Chat / build log */}
        <aside className="border-r border-border bg-card/30 flex flex-col min-h-[60vh]">
          <div ref={logRef} className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "you" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${m.role === "you" ? "bg-gradient-brand text-brand-foreground" : "bg-card border border-border"}`}>
                  {m.text}
                </div>
              </div>
            ))}
            <div className="rounded-2xl border border-border bg-background/40 p-4">
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
                <Sparkles className="size-3.5 text-brand" /> Build steps
              </div>
              <ul className="space-y-2">
                {STEPS.map((s, i) => {
                  const state = i < step ? "done" : i === step ? "doing" : "todo";
                  return (
                    <li key={s} className="flex items-center gap-2 text-sm">
                      <span className={`grid place-items-center size-5 rounded-full ${state === "done" ? "bg-gradient-brand text-brand-foreground" : state === "doing" ? "bg-card border border-brand" : "bg-card border border-border"}`}>
                        {state === "done" ? <Check className="size-3" /> : state === "doing" ? <Loader2 className="size-3 animate-spin" /> : <span className="size-1.5 rounded-full bg-muted-foreground/40" />}
                      </span>
                      <span className={state === "todo" ? "text-muted-foreground" : ""}>{s}</span>
                    </li>
                  );
                })}
              </ul>
              {done && (
                <p className="mt-3 text-xs text-muted-foreground">Preview is live. Tweak it below or chat to iterate.</p>
              )}
            </div>
          </div>
          <form onSubmit={sendMessage} className="border-t border-border p-3 flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Trendz to tweak something…"
              className="flex-1 rounded-full border border-border bg-background/60 px-4 py-2 text-sm outline-none focus:border-brand/60"
            />
            <button type="submit" disabled={!input.trim()} className="grid place-items-center size-9 rounded-full bg-gradient-brand text-brand-foreground disabled:opacity-40">
              <Send className="size-4" />
            </button>
          </form>
        </aside>

        {/* Canvas */}
        <main className="flex flex-col bg-background/40">
          <div className="border-b border-border px-4 h-12 flex items-center justify-between">
            <div className="inline-flex rounded-full border border-border p-1 bg-background/60">
              <TabBtn active={tab === "preview"} onClick={() => setTab("preview")} icon={<Eye className="size-3.5" />}>Preview</TabBtn>
              <TabBtn active={tab === "code"} onClick={() => setTab("code")} icon={<Code2 className="size-3.5" />}>Code</TabBtn>
            </div>
            <button onClick={() => { setStep(0); setDone(false); }} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
              <RefreshCw className="size-3.5" /> Rebuild
            </button>
          </div>
          <div className="flex-1 p-4 lg:p-6">
            {tab === "preview" ? (
              <div className="h-full min-h-[60vh] rounded-2xl border border-border bg-card overflow-hidden shadow-[var(--shadow-card)]">
                {done ? (
                  <iframe title="preview" srcDoc={previewDoc} className="w-full h-full min-h-[60vh] bg-white" />
                ) : (
                  <div className="h-full min-h-[60vh] grid place-items-center text-sm text-muted-foreground">
                    <div className="flex items-center gap-2"><Loader2 className="size-4 animate-spin" /> Generating preview…</div>
                  </div>
                )}
              </div>
            ) : (
              <pre className="h-full min-h-[60vh] rounded-2xl border border-border bg-card p-5 overflow-auto text-xs leading-relaxed">
                <code>{generatedCode}</code>
              </pre>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

function TabBtn({ active, onClick, icon, children }: { active: boolean; onClick: () => void; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${active ? "bg-gradient-brand text-brand-foreground" : "text-muted-foreground hover:text-foreground"}`}>
      {icon}{children}
    </button>
  );
}

function replyTo(text: string) {
  const t = text.toLowerCase();
  if (t.includes("color") || t.includes("palette")) return "Refreshing the palette — going for something more vivid.";
  if (t.includes("font")) return "Swapping typography. New pairing coming through.";
  if (t.includes("dark") || t.includes("light")) return "Theme adjusted. Preview is rebuilding.";
  if (t.includes("hero")) return "Reworking the hero — bigger statement, tighter copy.";
  return "Got it. Rolling that change into the next pass.";
}

function buildPreview(p: Project) {
  const title = escape(p.title);
  const prompt = escape(p.prompt);
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>
  :root{color-scheme:light}
  *{box-sizing:border-box}
  body{margin:0;font-family:Inter,system-ui,sans-serif;background:#fafafa;color:#0b0b14;min-height:100vh}
  .wrap{max-width:980px;margin:0 auto;padding:48px 24px}
  .badge{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:#fff;border:1px solid #eee;font-size:12px;color:#666}
  h1{font-family:'Space Grotesk',sans-serif;font-size:56px;line-height:1.05;letter-spacing:-.02em;margin:24px 0 12px}
  .grad{background:linear-gradient(135deg,#e94f8a,#7b6cff,#5fc8ff);-webkit-background-clip:text;background-clip:text;color:transparent}
  p.lead{color:#555;font-size:18px;max-width:620px}
  .cta{margin-top:28px;display:inline-flex;align-items:center;gap:8px;padding:12px 22px;border-radius:999px;background:linear-gradient(135deg,#e94f8a,#7b6cff,#5fc8ff);color:#fff;text-decoration:none;font-weight:600;font-size:14px;box-shadow:0 10px 40px rgba(123,108,255,.35)}
  .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:56px}
  .card{padding:20px;border-radius:18px;background:#fff;border:1px solid #eee;box-shadow:0 4px 30px rgba(0,0,0,.04)}
  .card h3{margin:0 0 6px;font-family:'Space Grotesk',sans-serif;font-size:16px}
  .card p{margin:0;color:#666;font-size:13px}
  .footer{margin-top:64px;padding-top:24px;border-top:1px solid #eee;color:#888;font-size:12px;display:flex;justify-content:space-between}
  @media(max-width:720px){.grid{grid-template-columns:1fr}h1{font-size:38px}}
</style></head><body><div class="wrap">
  <span class="badge">✦ Generated by Trendz</span>
  <h1>${title.split(" ").slice(0, -1).join(" ") || title} <span class="grad">${title.split(" ").slice(-1)[0] || ""}</span></h1>
  <p class="lead">${prompt}</p>
  <a href="#" class="cta">Get started →</a>
  <div class="grid">
    <div class="card"><h3>Fast</h3><p>Idea to live preview in seconds.</p></div>
    <div class="card"><h3>Beautiful</h3><p>Sensible defaults that look custom.</p></div>
    <div class="card"><h3>Yours</h3><p>Edit, remix, publish, share.</p></div>
  </div>
  <div class="footer"><span>Crafted with Trendz</span><span>© ${new Date().getFullYear()}</span></div>
</div></body></html>`;
}

function buildCode(p: Project) {
  return `// ${p.title}
// Auto-generated by Trendz from your prompt:
// "${p.prompt}"

import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <main className="min-h-screen grid place-items-center bg-zinc-50 text-zinc-900">
      <section className="max-w-2xl px-6 text-center">
        <span className="text-xs uppercase tracking-widest text-zinc-500">Generated by Trendz</span>
        <h1 className="mt-3 text-5xl font-bold tracking-tight">
          ${p.title}
        </h1>
        <p className="mt-4 text-zinc-600">${p.prompt}</p>
        <button
          onClick={() => setCount(c => c + 1)}
          className="mt-8 rounded-full bg-gradient-to-r from-pink-500 via-violet-500 to-cyan-400 text-white px-6 py-3 font-semibold"
        >
          Tap me · {count}
        </button>
      </section>
    </main>
  );
}
`;
}

function escape(s: string) {
  return s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]!));
}

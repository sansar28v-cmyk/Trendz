export type Project = {
  id: string;
  title: string;
  prompt: string;
  createdAt: number;
  visibility: "public" | "private";
  ownerId?: string | null;
  emoji?: string;
  hue?: string;
};

const KEY = "trendz.projects.v1";
const HUES = [
  "from-fuchsia-500/40 to-cyan-400/30",
  "from-amber-400/40 to-rose-500/30",
  "from-emerald-400/40 to-sky-500/30",
  "from-violet-500/40 to-pink-400/30",
  "from-blue-500/40 to-teal-400/30",
  "from-orange-400/40 to-fuchsia-500/30",
];
const EMOJIS = ["✦", "◎", "◐", "⌘", "⊛", "❖", "✺", "◈"];

export function loadProjects(): Project[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
}
export function saveProjects(p: Project[]) {
  localStorage.setItem(KEY, JSON.stringify(p));
}
export function getProject(id: string): Project | undefined {
  return loadProjects().find(p => p.id === id);
}
export function createProject(input: { prompt: string; visibility: "public" | "private"; ownerId?: string | null }): Project {
  const list = loadProjects();
  const p: Project = {
    id: crypto.randomUUID(),
    title: titleFromPrompt(input.prompt),
    prompt: input.prompt,
    createdAt: Date.now(),
    visibility: input.visibility,
    ownerId: input.ownerId ?? null,
    emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    hue: HUES[Math.floor(Math.random() * HUES.length)],
  };
  saveProjects([p, ...list].slice(0, 24));
  return p;
}
export function deleteProject(id: string) {
  saveProjects(loadProjects().filter(p => p.id !== id));
}

function titleFromPrompt(prompt: string): string {
  const cleaned = prompt.replace(/^(build|create|make|design)\s+(a|an|the)?\s*/i, "").trim();
  const short = cleaned.split(/[:.\n]/)[0].slice(0, 48);
  return short.charAt(0).toUpperCase() + short.slice(1) || "Untitled spark";
}

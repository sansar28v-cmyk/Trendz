export type Template = {
  slug: string;
  tag: string;
  title: string;
  desc: string;
  emoji: string;
  hue: string;
  prompt: string;
};

export const TEMPLATES: Template[] = [
  { slug: "neon-portfolio", tag: "Trending", title: "Neon Portfolio", desc: "Bold one-page portfolio with motion and grain.", emoji: "✦", hue: "from-fuchsia-500/40 to-cyan-400/30",
    prompt: "Design a neon, single-page portfolio for an indie designer with a hero, project grid, and an about strip." },
  { slug: "creator-store", tag: "New", title: "Creator Store", desc: "Sell digital products with a single share link.", emoji: "◎", hue: "from-amber-400/40 to-rose-500/30",
    prompt: "Build a minimal storefront for selling digital downloads with product cards and a checkout button." },
  { slug: "pulse-dashboard", tag: "Popular", title: "Pulse Dashboard", desc: "Real-time analytics for tiny teams.", emoji: "◐", hue: "from-emerald-400/40 to-sky-500/30",
    prompt: "Create a clean analytics dashboard with KPI cards, a line chart, and a recent activity feed." },
  { slug: "loop-journal", tag: "Fresh", title: "Loop Journal", desc: "A calm daily journal with streaks.", emoji: "⌘", hue: "from-violet-500/40 to-pink-400/30",
    prompt: "Make a soft, focused daily journal app with streaks, prompts, and a calendar heatmap." },
  { slug: "booking-studio", tag: "Pro", title: "Booking Studio", desc: "Take appointments on autopilot.", emoji: "⊛", hue: "from-blue-500/40 to-teal-400/30",
    prompt: "Build a booking page where visitors can pick a time slot and confirm an appointment." },
  { slug: "lyric-cards", tag: "Indie", title: "Lyric Cards", desc: "Share quotes as beautiful cards.", emoji: "❖", hue: "from-orange-400/40 to-fuchsia-500/30",
    prompt: "Create a tool that turns a typed quote into a shareable, gradient lyric card." },
  { slug: "habit-orbit", tag: "Wellness", title: "Habit Orbit", desc: "Track habits as orbiting planets.", emoji: "✺", hue: "from-cyan-400/40 to-violet-500/30",
    prompt: "Build a habit tracker that visualises each habit as a planet orbiting around the user." },
  { slug: "recipe-remix", tag: "AI", title: "Recipe Remix", desc: "AI-generated weeknight dinners.", emoji: "◈", hue: "from-rose-500/40 to-amber-400/30",
    prompt: "Make an AI-powered recipe generator with cuisine filters and a save-to-cookbook button." },
  { slug: "band-epk", tag: "Music", title: "Indie Band EPK", desc: "Press kit that actually slaps.", emoji: "◇", hue: "from-pink-500/40 to-violet-500/30",
    prompt: "Design an EPK for an indie band with bio, tour dates, press quotes, and a streaming link grid." },
];

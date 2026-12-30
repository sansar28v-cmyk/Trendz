import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About — Trendz" }, { name: "description", content: "About Trendz, the team, and how to get in touch." }] }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto max-w-3xl px-6 pt-20 pb-20">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">A trendier way to build</h1>
        <p className="mt-5 text-muted-foreground">
          Trendz is a tiny studio obsessed with shrinking the gap between idea and live app.
          We believe the next decade of software will be made by people who care about taste, shipped from a prompt.
        </p>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-border bg-card/60 p-5">
            <h3 className="font-semibold">Careers</h3>
            <p className="text-sm text-muted-foreground mt-1">We're a small team. We hire for taste, then teach the rest.</p>
            <a href="mailto:hi@trendz.app" className="mt-3 inline-block text-sm text-brand">hi@trendz.app →</a>
          </div>
          <div className="rounded-2xl border border-border bg-card/60 p-5">
            <h3 className="font-semibold">Contact</h3>
            <p className="text-sm text-muted-foreground mt-1">Press, partnerships, or just a hello.</p>
            <a href="mailto:hello@trendz.app" className="mt-3 inline-block text-sm text-brand">hello@trendz.app →</a>
          </div>
        </div>
        <p className="mt-12 text-sm text-muted-foreground">Built and maintained with care by <span className="text-foreground font-semibold">Sandeep</span>. <Link to="/" className="underline">Back home →</Link></p>
      </section>
      <SiteFooter />
    </div>
  );
}

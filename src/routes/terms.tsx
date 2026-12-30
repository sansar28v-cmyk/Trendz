import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms — Trendz" }, { name: "description", content: "Terms of use for Trendz." }] }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto max-w-3xl px-6 pt-20 pb-20">
        <h1 className="text-4xl font-bold">Terms</h1>
        <p className="mt-4 text-muted-foreground">
          Trendz is provided as-is for creative exploration. Don't use it to build anything harmful, deceptive, or illegal.
          By using Trendz you agree to keep things kind and respect other makers' work.
        </p>
        <h2 className="mt-10 text-xl font-semibold">Your content</h2>
        <p className="mt-3 text-muted-foreground text-sm">You own what you create. Public projects can be viewed and remixed by others on the community grid.</p>
        <h2 className="mt-10 text-xl font-semibold">Changes</h2>
        <p className="mt-3 text-muted-foreground text-sm">We may update these terms as Trendz grows. Material changes will be highlighted on this page.</p>
      </section>
      <SiteFooter />
    </div>
  );
}

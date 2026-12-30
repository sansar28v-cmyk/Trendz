import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy — Trendz" }, { name: "description", content: "How Trendz handles your data." }] }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto max-w-3xl px-6 pt-20 pb-20 prose-invert">
        <h1 className="text-4xl font-bold">Privacy</h1>
        <p className="mt-4 text-muted-foreground">
          This Trendz demo stores your projects and sign-in info locally in your browser. Nothing leaves your device.
          When Trendz adds a hosted backend, this page will spell out what is collected, how it is used, and how to delete it.
        </p>
        <h2 className="mt-10 text-xl font-semibold">What we store locally</h2>
        <ul className="mt-3 list-disc list-inside text-muted-foreground space-y-1 text-sm">
          <li>Your account name, email, and password (in your browser's localStorage).</li>
          <li>Projects you create, including title, prompt, and visibility.</li>
        </ul>
        <h2 className="mt-10 text-xl font-semibold">Your controls</h2>
        <p className="mt-3 text-muted-foreground text-sm">Clearing your browser storage removes everything Trendz keeps about you.</p>
      </section>
      <SiteFooter />
    </div>
  );
}

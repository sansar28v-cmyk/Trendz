import { Link } from "@tanstack/react-router";
import { TrendzLogo } from "./TrendzLogo";
import { Github, Twitter, Linkedin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t-[1.5px] border-foreground bg-card/40">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 border-b-[1.5px] border-foreground pb-8">
          <h3 className="text-5xl md:text-7xl leading-[0.95]" style={{ fontFamily: "var(--font-display)" }}>
            Made with intention.<br/>
            <span className="italic text-muted-foreground">Shipped with speed.</span>
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          <div>
            <TrendzLogo />
            <p className="mt-4 text-sm text-muted-foreground max-w-sm">
              A trendier way to ship. Describe it, see it live, share it with the world.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {[
                { icon: Twitter, href: "https://twitter.com" },
                { icon: Github, href: "https://github.com" },
                { icon: Linkedin, href: "https://linkedin.com" },
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noreferrer" className="grid place-items-center size-9 rounded-sm border-[1.5px] border-foreground hover:bg-foreground hover:text-background transition">
                  <s.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
          <FooterCol title="Product" items={[
            { label: "Templates", to: "/templates" },
            { label: "Pricing", to: "/pricing" },
            { label: "Enterprise", to: "/enterprise" },
            { label: "Community", to: "/community" },
          ]} />
          <FooterCol title="Company" items={[
            { label: "About", to: "/about" },
            { label: "Careers", to: "/about" },
            { label: "Contact", to: "/about" },
          ]} />
          <FooterCol title="Legal" items={[
            { label: "Privacy", to: "/privacy" },
            { label: "Terms", to: "/terms" },
            { label: "Security", to: "/privacy" },
          ]} />
        </div>
        <div className="mt-12 pt-6 border-t border-foreground/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground font-mono uppercase tracking-[0.18em]" style={{ fontFamily: "var(--font-mono)" }}>
          <p>© {new Date().getFullYear()} Trendz · All rights reserved by <span className="text-foreground font-semibold">Sandeep</span></p>
          <p>Crafted with intention · Made for makers</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; to: string }[] }) {
  return (
    <div>
      <h4 className="text-foreground mb-3 text-[11px] uppercase tracking-[0.22em] font-mono" style={{ fontFamily: "var(--font-mono)" }}>{title}</h4>
      <ul className="space-y-2 text-sm text-muted-foreground">
        {items.map(i => (
          <li key={i.label}>
            <Link to={i.to} className="hover:text-foreground transition">{i.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/site";

const links = [
  { n: "01", label: "GitHub", href: profile.github },
  { n: "02", label: "LinkedIn", href: profile.linkedin },
  { n: "03", label: "Email", href: `mailto:${profile.email}` },
];

export function Footer() {
  return (
    <footer className="border-t border-border py-6 pl-7 sm:pl-0">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono-ui text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          {profile.name} / {profile.role}
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono-ui text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-accent"
            >
              {link.n} {link.label}
              <ArrowUpRight className="h-3 w-3" />
            </a>
          ))}
        </div>
        <p className="font-mono-ui text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}

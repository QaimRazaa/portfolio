import { BrainCircuit, GraduationCap, Layers, ShieldCheck } from "lucide-react";
import { aboutCards, education, profile } from "@/data/site";
import { FadeIn, SectionHeading } from "./SectionHeading";

const icons = {
  layers: Layers,
  shield: ShieldCheck,
  brain: BrainCircuit,
  grad: GraduationCap,
};

export function About() {
  return (
    <section id="about" className="relative pb-12 pt-12 sm:pb-16">
      <div className="mx-auto max-w-6xl px-3">
        <SectionHeading
          eyebrow="About me"
          title="Cross-platform apps that hold up after launch"
          subtitle={profile.about}
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {aboutCards.map((card, i) => {
            const Icon = icons[card.icon];
            return (
              <FadeIn key={card.title} delay={i * 0.08}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card/50 p-5 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[var(--shadow-glow)]">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs tracking-[0.2em] text-muted-foreground/50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.body}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>
        <FadeIn>
          <div className="mt-4 flex flex-col justify-between gap-4 rounded-3xl border border-border bg-secondary/30 p-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Education</p>
              <h3 className="mt-2 font-display text-lg font-semibold">{education.degree}</h3>
              <p className="text-sm text-muted-foreground">{education.school}</p>
            </div>
            <span className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground">
              {education.period}
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

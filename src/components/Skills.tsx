import { skillGroups } from "@/data/site";
import { FadeIn, SplitLine } from "./SectionHeading";
import { SkillOrbit } from "./skills/SkillOrbit";

const proofs = [
  { k: "01", t: "AI Flutter apps", d: "Moonlight — generation, IAP, shipping" },
  { k: "02", t: "Store ready", d: "Play Store and App Store delivery" },
  { k: "03", t: "1.5+ years", d: "Production iOS and Android" },
  { k: "04", t: "Taught the stack", d: "8-week live Flutter curriculum" },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-8 sm:py-10">
      <div className="pointer-events-none absolute inset-0 grid-backdrop opacity-40" />
      <div className="relative mx-auto max-w-6xl px-3">
        <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.2fr_0.85fr]">
          <FadeIn>
            <p className="inline-flex font-mono-ui text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              <span className="rounded-sm border border-border bg-secondary/60 px-2 py-1">
                03 / capability
              </span>
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
              <SplitLine className="split-line-inline">Skills in</SplitLine>{" "}
              <span className="text-gradient">
                <SplitLine className="split-line-inline" delay={0.12}>
                  orbit
                </SplitLine>
              </span>
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Languages, frameworks and tools don't sit in separate boxes here. They revolve around
              the same job: shipping Flutter apps that still work after launch.
            </p>
          </FadeIn>

          <FadeIn delay={0.08}>
            <SkillOrbit />
          </FadeIn>

          <FadeIn delay={0.12}>
            <p className="font-mono-ui text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              Proof in practice
            </p>
            <ul className="mt-4 space-y-2">
              {proofs.map((item) => (
                <li
                  key={item.k}
                  className="rounded-xl border border-border bg-card/50 px-3 py-2.5 transition-colors hover:border-accent/40"
                >
                  <p className="font-mono-ui text-[10px] uppercase tracking-[0.18em] text-accent">
                    {item.k} / {item.t}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.d}</p>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        <FadeIn className="mt-10">
          <div className="flex flex-wrap justify-center gap-2">
            {skillGroups.flatMap((group) => group.items).map((item, j) => (
              <span
                key={`${item}-${j}`}
                className="skill-chip inline-flex cursor-default items-center rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs text-muted-foreground"
                style={{ animationDelay: `${0.04 + j * 0.02}s` }}
              >
                {item}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

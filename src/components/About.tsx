import { aboutCards, education, profile } from "@/data/site";
import { FadeIn, SplitLine, ZoomWords } from "./SectionHeading";

const dartLines = [
  ["01", "class AboutMe {"],
  ["02", "  final role = 'Flutter Developer';"],
  ["03", "  final years = '1.5+';"],
  ["04", "  final owns = 'end-to-end';"],
  ["05", "  final cares = 'edge cases';"],
  ["06", "  final extras = ['AI', 'IAP', 'teaching'];"],
  ["07", "}"],
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-8 sm:py-10">
      <div className="pointer-events-none absolute inset-0 grid-backdrop opacity-40" />
      <div className="relative mx-auto max-w-6xl px-3">
        <FadeIn className="flex flex-col gap-2 font-mono-ui text-[10px] uppercase tracking-[0.22em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:text-[11px]">
          <p>
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            01 / about
          </p>
          <p>{profile.location} · iOS & Android</p>
        </FadeIn>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <FadeIn>
            <h2 className="font-display text-4xl font-bold leading-[0.92] tracking-tight sm:text-6xl">
              <SplitLine>Cross-platform apps that</SplitLine>
              <SplitLine className="mt-1 text-stroke" delay={0.18}>
                hold up.
              </SplitLine>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {profile.about}
            </p>

            <ol className="relative mt-8 space-y-0 border-l border-border pl-5">
              {aboutCards.map((card, i) => (
                <li key={card.title} className="relative pb-6 last:pb-0">
                  <span className="absolute -left-[27px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-background" />
                  <p className="font-mono-ui text-[10px] uppercase tracking-[0.2em] text-accent">
                    {String(i + 1).padStart(2, "0")} / {card.title}
                  </p>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-foreground">
                    {card.body}
                  </p>
                </li>
              ))}
            </ol>
          </FadeIn>

          <FadeIn delay={0.08} className="lg:sticky lg:top-24">
            <DartPanel file="about.dart" lines={dartLines} />
            <div className="mt-3 overflow-hidden rounded-2xl border border-border bg-secondary/30">
              <div className="flex items-center justify-between border-b border-border px-4 py-2">
                <p className="font-mono-ui text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  education.dart
                </p>
                <p className="font-mono-ui text-[10px] uppercase tracking-[0.16em] text-accent">
                  in progress
                </p>
              </div>
              <div className="px-4 py-4">
                <h3 className="font-display text-lg font-semibold">
                  <ZoomWords>{education.degree}</ZoomWords>
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{education.school}</p>
                <p className="mt-3 font-mono-ui text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {education.period}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function DartPanel({ file, lines }: { file: string; lines: string[][] }) {
  return (
    <div className="glass-panel rounded-2xl p-4 font-mono text-[11px] leading-relaxed sm:p-5 sm:text-xs">
      <div className="mb-3 flex items-center gap-2 border-b border-border pb-2">
        <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/50" />
        <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
        <span className="ml-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{file}</span>
      </div>
      {lines.map(([n, line]) => (
        <div key={n} className="flex gap-3 text-muted-foreground">
          <span className="w-5 select-none text-right text-muted-foreground/40">{n}</span>
          <span className="whitespace-pre text-foreground/85">{highlightDart(line)}</span>
        </div>
      ))}
    </div>
  );
}

function highlightDart(line: string) {
  const parts = line.split(/('[^']*')/);
  return parts.map((part, i) =>
    part.startsWith("'") ? (
      <span key={i} className="text-accent">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

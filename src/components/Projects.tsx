import { Github } from "lucide-react";
import moonlightMockup from "@/assets/moonlight.png";
import sehatMockup from "@/assets/sehat-ke-baat.png";
import harmonyMockup from "@/assets/harmony-gym.png";
import gritMockup from "@/assets/grit.png";
import waterMockup from "@/assets/home-water.png";
import cryptoMockup from "@/assets/crypto-tracker.png";
import umrahMockup from "@/assets/umrah.png";
import { projects } from "@/data/site";
import { FadeIn } from "./SectionHeading";

const projectImages = {
  sehat: sehatMockup,
  moonlight: moonlightMockup,
  harmony: harmonyMockup,
  grit: gritMockup,
  water: waterMockup,
  crypto: cryptoMockup,
  umrah: umrahMockup,
};

export function Projects() {
  return (
    <section id="projects" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-2 sm:px-3">
        <FadeIn className="text-center">
          <h2 className="font-display text-4xl font-bold tracking-tight text-gradient sm:text-5xl">Projects</h2>
          <p className="mt-3 text-base text-foreground/80">Stuff I loved shipping</p>
        </FadeIn>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, i) => {
            const image = project.image ? projectImages[project.image] : null;

            return (
              <FadeIn key={project.title} delay={(i % 3) * 0.06}>
                <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-transform duration-500 hover:-translate-y-1">
                  <div className="relative aspect-[16/9] overflow-hidden bg-secondary">
                    <span className="absolute left-2 top-2 z-10 rounded-full bg-accent/20 px-2 py-0.5 text-[10px] font-medium text-accent backdrop-blur-sm">
                      {project.tag}
                    </span>
                    {image ? (
                      <img
                        src={image}
                        alt={`${project.title} preview`}
                        className={
                          project.image === "moonlight"
                            ? "h-full w-full scale-[1.10] object-cover object-center"
                            : project.image === "grit"
                              ? "h-full w-full scale-110 object-cover object-center"
                              : "h-full w-full object-cover object-center"
                        }
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col px-2.5 pb-2.5 pt-2">
                    <h3 className="font-display text-lg font-semibold tracking-tight">{project.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{project.description}</p>
                    <ul className="mt-2 space-y-1">
                      {project.points.map((point) => (
                        <li key={point} className="flex gap-2 text-xs text-muted-foreground">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {project.stack.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-secondary/60 px-2 py-0.5 text-[10px] text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto flex flex-wrap gap-2 pt-2">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 px-2.5 py-1 text-[11px] font-medium text-accent transition-colors hover:bg-accent/10"
                        >
                          {link.kind === "github" ? <Github className="h-3 w-3" /> : null}
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

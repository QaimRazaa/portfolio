import { Briefcase } from "lucide-react";
import { experience } from "@/data/site";
import { FadeIn, SectionHeading } from "./SectionHeading";

function JobMeta({
  job,
  align = "left",
}: {
  job: (typeof experience)[number];
  align?: "left" | "right";
}) {
  return (
    <div className={align === "right" ? "md:text-right" : ""}>
      <p className="text-sm text-muted-foreground">{job.period}</p>
      <h3 className="mt-1 font-display text-xl font-semibold tracking-tight sm:text-2xl">{job.role}</h3>
      <p className="mt-1 text-sm font-medium text-accent">{job.company}</p>
      <p className="mt-0.5 text-xs text-muted-foreground">{job.mode}</p>
    </div>
  );
}

function JobCard({ job }: { job: (typeof experience)[number] }) {
  return (
    <div className="rounded-2xl border border-border bg-card/90 p-5">
      <ul className="space-y-2.5">
        {job.points.map((point) => (
          <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
            <span className="mt-0.5 shrink-0 font-mono text-accent">&gt;</span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TimelineDot() {
  return (
    <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-accent/40 bg-background text-accent shadow-[0_0_16px_color-mix(in_oklab,var(--accent)_35%,transparent)]">
      <Briefcase className="h-3.5 w-3.5" />
    </span>
  );
}

export function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-12 sm:py-16">
      <p className="pointer-events-none absolute inset-0 select-none overflow-hidden font-mono text-[11px] leading-6 text-foreground/[0.035]">
        {Array.from({ length: 18 }, (_, i) => (
          <span key={i} className="block px-8">
            {`class Experience { final role = 'Flutter Developer'; final stack = ['Dart','Firebase']; }`}
          </span>
        ))}
      </p>
      <div className="relative mx-auto max-w-5xl px-3">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've shipped"
          subtitle="Five roles across product teams, agencies and teaching — all of them Flutter, all of them in production."
        />

        <div className="relative mt-10 md:hidden">
          <div className="absolute bottom-4 left-[15px] top-2 w-px bg-accent/40" />
          <div className="space-y-10">
            {experience.map((job) => (
              <FadeIn key={`${job.company}-${job.period}`} className="relative pl-12">
                <span className="absolute left-0 top-1">
                  <TimelineDot />
                </span>
                <JobMeta job={job} />
                <div className="mt-4">
                  <JobCard job={job} />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        <div className="relative mt-12 hidden md:block">
          <div className="absolute bottom-8 left-1/2 top-4 w-px -translate-x-1/2 bg-accent/45" />
          <div className="space-y-6">
            {experience.map((job, i) => {
              const metaOnLeft = i % 2 === 0;
              const meta = <JobMeta job={job} align={metaOnLeft ? "right" : "left"} />;
              const card = <JobCard job={job} />;

              return (
                <div
                  key={`${job.company}-${job.period}`}
                  className="grid grid-cols-[1fr_2.5rem_1fr] items-center"
                >
                  <FadeIn from={metaOnLeft ? "left" : "right"} className="pr-8">
                    {metaOnLeft ? meta : card}
                  </FadeIn>
                  <FadeIn className="flex justify-center">
                    <TimelineDot />
                  </FadeIn>
                  <FadeIn from={metaOnLeft ? "right" : "left"} className="pl-8">
                    {metaOnLeft ? card : meta}
                  </FadeIn>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

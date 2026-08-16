import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { useRef, type MouseEvent } from "react";
import portrait from "@/assets/qaim-portrait.png";
import { marqueeItems, profile, rotatingPhrases, stats } from "@/data/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useTypewriter } from "@/hooks/use-typewriter";
import { SkillMark } from "./skills/SkillMark";
import { FloatingWords } from "./FloatingWords";

function shouldSkipTilt() {
  if (typeof window === "undefined") return true;
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    window.matchMedia("(pointer: coarse)").matches
  );
}

function PortraitFrame() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 160, damping: 18, mass: 0.4 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), spring);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), spring);

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    if (shouldSkipTilt()) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px] [perspective:900px]">
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <p className="hero-backdrop-text">Flutter Developer</p>
        <div className="hero-circle" />
        <span className="hero-dot hero-dot-left" />
        <span className="hero-dot hero-dot-right" />
        <img
          src={portrait}
          alt="Syed Qaim Raza, Flutter developer, in a dark three-piece suit"
          className="absolute inset-0 z-[2] m-auto h-[88%] w-[88%] select-none object-contain object-center drop-shadow-2xl"
        />
      </motion.div>
    </div>
  );
}

export function Hero() {
  const typed = useTypewriter(rotatingPhrases);
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 72]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.65], [1, reduced ? 1 : 0.2]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -56]);

  return (
    <section ref={sectionRef} id="top" className="relative overflow-hidden pb-0 pt-28 sm:pt-32">
      <FloatingWords />
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-8 px-3 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div style={{ y: copyY, opacity: copyOpacity }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center gap-2"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Available for hire · Onsite
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              <MapPin className="h-3 w-3" /> {profile.location}
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.07 }}
            transition={{ delay: 0.1, scale: { delay: 0, duration: 0.14, ease: "easeOut" } }}
            className="mt-5 origin-center text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl"
          >
            Syed Qaim
            <br />
            <span className="text-gradient">Raza</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-3 font-display text-lg text-foreground/90 sm:text-2xl"
          >
            I build <span className="text-gradient">{typed}</span>
            <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] animate-caret bg-accent" />
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground"
          >
            {profile.summary}
          </motion.p>
          <div className="mt-6 max-w-xs">
            {stats.map((item) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="rounded-2xl border border-border bg-secondary/30 px-5 py-4 transition-colors duration-300 hover:border-accent/40"
              >
                <div className="font-display text-2xl font-bold text-gradient">{item.value}</div>
                <div className="mt-1 text-[11px] leading-tight text-muted-foreground">{item.label}</div>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <a
              href="#contact"
              className="group relative overflow-hidden rounded-full bg-[image:var(--gradient-primary)] px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform duration-300 hover:scale-[1.04] hover:glow-ring"
            >
              <span className="relative z-10 inline-flex items-center gap-2">
                Hire me <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
            <a
              href="/Syed-Qaim-Raza-Resume.pdf"
              download="Syed-Qaim-Raza-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-secondary"
            >
              <Download className="h-4 w-4" /> Download CV
            </a>
            <a href="#projects" className="story-link text-sm font-semibold text-muted-foreground hover:text-foreground">
              View work
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="mt-5 flex items-center gap-3"
          >
            {[
              { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
              { href: profile.github, label: "GitHub", Icon: Github },
              { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                className="rounded-full border border-accent/25 bg-secondary p-3 text-accent transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent hover:text-primary-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </motion.div>
        </motion.div>
        <motion.div style={{ y: portraitY }} className="relative mx-auto w-full max-w-md">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
          <PortraitFrame />
          <div className="glass-panel relative z-[3] -mt-24 rounded-2xl p-4 font-mono text-[11px] leading-relaxed sm:-mt-28 sm:text-xs">
            <div className="mb-3 flex items-center gap-2 border-b border-border pb-2">
              <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/50" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
              <span className="ml-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">developer.dart</span>
            </div>
            {[
              ["01", <>final dev = Developer(</>],
              ["02", <>{"  "}name: <span className="text-accent">'Syed Qaim Raza'</span>,</>],
              ["03", <>{"  "}role: <span className="text-accent">'Flutter Developer'</span>,</>],
              ["04", <>);</>],
            ].map(([n, line]) => (
              <div key={String(n)} className="flex gap-3 text-muted-foreground">
                <span className="select-none text-muted-foreground/40">{n}</span>
                <span className="whitespace-pre text-foreground/85">{line}</span>
              </div>
            ))}
          </div>
          </motion.div>
        </motion.div>
      </div>
      <div className="relative mt-12 overflow-hidden border-y border-border py-3">
        <div className="flex w-max animate-marquee gap-8 pr-8">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex items-center gap-2 font-display text-sm uppercase tracking-[0.25em] text-muted-foreground"
            >
              <SkillMark name={item} size="md" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

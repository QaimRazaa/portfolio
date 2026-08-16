import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function FadeIn({
  children,
  className,
  delay = 0,
  from = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: "up" | "left" | "right";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { root: null, threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal reveal-${from} ${visible ? "is-in" : ""} ${className ?? ""}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

function shouldSkipDock() {
  if (typeof window === "undefined") return true;
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    window.matchMedia("(pointer: coarse)").matches ||
    window.matchMedia("(hover: none)").matches
  );
}

function magnifyAt(container: HTMLElement, cursorX: number | null) {
  const chars = container.querySelectorAll<HTMLElement>("[data-dock-char]");
  const size = Number.parseFloat(getComputedStyle(container).fontSize) || 24;
  const radius = size * 0.85;

  chars.forEach((el) => {
    if (cursorX == null) {
      el.style.transform = "scale(1)";
      el.style.zIndex = "1";
      return;
    }
    const box = el.getBoundingClientRect();
    const dist = Math.abs(cursorX - (box.left + box.width / 2));
    const t = Math.max(0, 1 - dist / radius);
    const eased = t * t * (3 - 2 * t);
    el.style.transform = `scale(${1 + 0.42 * eased})`;
    el.style.zIndex = eased > 0.08 ? String(Math.round(2 + eased * 8)) : "1";
  });
}

function dockMove(event: MouseEvent<HTMLElement>) {
  if (shouldSkipDock()) return;
  magnifyAt(event.currentTarget, event.clientX);
}

function dockLeave(event: MouseEvent<HTMLElement>) {
  magnifyAt(event.currentTarget, null);
}

function DockChars({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {Array.from(text).map((ch, i) =>
        ch === " " ? (
          <span key={i} className="dock-space">
            {" "}
          </span>
        ) : (
          <span key={i} data-dock-char className={`dock-char ${className ?? ""}`}>
            {ch}
          </span>
        ),
      )}
    </>
  );
}

export function SplitLine({
  children,
  className,
  delay = 0,
}: {
  children: string;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { root: null, threshold: 0.2, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className={`split-line ${visible ? "is-in" : ""} ${className ?? ""}`}
      onMouseMove={visible && !reduced ? dockMove : undefined}
      onMouseLeave={visible && !reduced ? dockLeave : undefined}
    >
      {children.split(" ").map((word, i) => (
        <span key={`${word}-${i}`} className="split-word">
          <span style={{ transitionDelay: `${delay + i * 0.05}s` }}>
            <DockChars text={word} />
          </span>
        </span>
      ))}
    </span>
  );
}

export function MagnifyText({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <span
      className="magnify-text"
      onMouseMove={reduced ? undefined : dockMove}
      onMouseLeave={reduced ? undefined : dockLeave}
    >
      <DockChars text={children} className={className} />
    </span>
  );
}

export const ZoomWords = MagnifyText;

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <FadeIn className="mx-auto max-w-2xl text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        {eyebrow}
      </span>
      <h2 className="mt-3 text-3xl font-bold sm:text-5xl">
        <SplitLine>{title}</SplitLine>
      </h2>
      {subtitle ? <p className="mt-2 text-base text-muted-foreground">{subtitle}</p> : null}
    </FadeIn>
  );
}

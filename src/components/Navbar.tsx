import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { navLinks } from "@/data/site";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

function linkClass(href: string, active: string, compact = false) {
  const isActive = active === href;
  const base = compact
    ? "block rounded-xl px-4 py-3 text-sm transition-colors"
    : "rounded-full px-4 py-2 text-sm transition-colors";

  return isActive
    ? `${base} bg-accent/15 text-accent`
    : `${base} text-muted-foreground hover:bg-secondary hover:text-foreground`;
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = navLinks.map((link) => link.href.slice(1));

    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const lastHref = navLinks[navLinks.length - 1]?.href ?? "";
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120;
      if (nearBottom && lastHref) {
        setActive(lastHref);
        return;
      }

      const marker = Math.max(180, window.innerHeight * 0.32);
      let current = "";
      for (const id of ids) {
        const section = document.getElementById(id);
        if (!section) continue;
        if (section.getBoundingClientRect().top <= marker) current = `#${id}`;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-2.5 transition-all duration-300 ${
          scrolled
            ? "border border-border/90 bg-card/85 shadow-lg shadow-black/25 backdrop-blur-xl"
            : "border border-border/60 bg-card/50 shadow-md shadow-black/10 backdrop-blur-md"
        }`}
      >
        <a
          href="#top"
          className="group flex items-center font-display text-base font-bold tracking-tight text-foreground transition-colors hover:text-accent sm:text-lg"
        >
          Syed Qaim Raza<span className="text-accent transition-transform duration-300 group-hover:scale-125">.</span>
        </a>
        <ul className="hidden items-center gap-1 rounded-full border border-border/40 bg-secondary/30 p-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active === link.href ? "page" : undefined}
                className={linkClass(link.href, active)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden rounded-full bg-[image:var(--gradient-primary)] px-5 py-2 text-sm font-semibold text-primary-foreground shadow-[0_0_15px_rgba(124,243,160,0.18)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(124,243,160,0.35)] sm:inline-flex"
          >
            Hire me
          </a>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="rounded-full border border-border bg-secondary/50 p-2 md:hidden"
            type="button"
          >
            <span className="block h-0.5 w-5 bg-foreground" />
            <span className="mt-1.5 block h-0.5 w-5 bg-foreground" />
          </button>
        </div>
      </nav>
      {open ? (
        <motion.ul
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel mx-auto mt-2 max-w-6xl rounded-2xl p-2 md:hidden"
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={active === link.href ? "page" : undefined}
                className={linkClass(link.href, active, true)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </motion.ul>
      ) : null}
    </motion.header>
  );
}

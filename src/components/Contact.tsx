import { FormEvent, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { profile } from "@/data/site";
import { FadeIn, SplitLine } from "./SectionHeading";

const FORMSPREE_URL =
  import.meta.env.VITE_FORMSPREE_URL?.trim() || "https://formspree.io/f/meajlyag";

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Enter a valid email address").max(255),
  subject: z.string().trim().max(150, "Subject is too long").optional(),
  message: z
    .string()
    .trim()
    .min(10, "Tell me a little more (10+ characters)")
    .max(2000, "Message is too long"),
});

const pillars = [
  { id: "01", title: "Think", line: "Clear direction" },
  { id: "02", title: "Build", line: "Useful systems" },
  { id: "03", title: "Ship", line: "Real outcomes" },
];

const fieldClass =
  "w-full rounded-2xl border border-border bg-secondary/40 px-4 py-3 text-sm outline-none transition-all duration-300 placeholder:text-muted-foreground focus:border-primary focus:bg-secondary/70 focus:ring-2 focus:ring-ring/40";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const update = (key: keyof typeof form) => (event: { target: { value: string } }) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }));

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setSending(true);

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: parsed.data.name,
          email: parsed.data.email,
          subject: parsed.data.subject || "Portfolio contact",
          message: parsed.data.message,
        }),
      });

      if (!response.ok) {
        throw new Error("Formspree rejected the message");
      }

      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      toast.success("Message sent — I'll reply within 24 hours.");
    } catch {
      toast.error("Something went wrong. Please try again or email me directly.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden py-8 sm:py-10">
      <div className="pointer-events-none absolute inset-0 grid-backdrop opacity-50" />
      <div className="relative mx-auto max-w-6xl px-3">
        <FadeIn className="flex flex-col gap-2 font-mono-ui text-[10px] uppercase tracking-[0.22em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:text-[11px]">
          <p>
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            Available for hire · onsite / remote
          </p>
          <p>{profile.location} / building worldwide</p>
        </FadeIn>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <FadeIn>
            <p className="font-mono-ui text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              The next app starts with a conversation
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[0.92] tracking-tight sm:text-6xl">
              <SplitLine>Let's ship something worth</SplitLine>
              <SplitLine className="mt-1 text-stroke" delay={0.22}>
                shipping.
              </SplitLine>
            </h2>
            <div className="mt-10 grid gap-6 border-t border-border pt-6 sm:grid-cols-3 sm:gap-0">
              {pillars.map((item, i) => (
                <div
                  key={item.id}
                  className={`sm:px-4 ${i === 0 ? "sm:pl-0" : "sm:border-l sm:border-border"}`}
                >
                  <p className="font-mono-ui text-[11px] uppercase tracking-[0.2em] text-accent">
                    {item.id} / {item.title}
                  </p>
                  <p className="mt-2 font-mono-ui text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    {item.line}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono-ui text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              <p>Response 24 hours</p>
              <p>Work mode remote / worldwide</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-card/80 p-5 sm:p-6">
              <div className="mb-5 flex items-start justify-between gap-3">
                <p className="font-mono-ui text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Project intake / open
                </p>
                <ArrowUpRight className="h-4 w-4 text-accent" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block font-mono-ui text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Name
                  </label>
                  <input
                    id="name"
                    className={fieldClass}
                    placeholder="Your name"
                    maxLength={100}
                    value={form.name}
                    onChange={update("name")}
                  />
                  {errors.name ? <p className="mt-1.5 text-xs text-destructive">{errors.name}</p> : null}
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block font-mono-ui text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Email
                  </label>
                  <input
                    id="email"
                    className={fieldClass}
                    placeholder="you@company.com"
                    maxLength={255}
                    value={form.email}
                    onChange={update("email")}
                  />
                  {errors.email ? <p className="mt-1.5 text-xs text-destructive">{errors.email}</p> : null}
                </div>
              </div>
              <div className="mt-4">
                <label htmlFor="subject" className="mb-2 block font-mono-ui text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Subject
                </label>
                <input
                  id="subject"
                  className={fieldClass}
                  placeholder="Flutter role, freelance project, question…"
                  maxLength={150}
                  value={form.subject}
                  onChange={update("subject")}
                />
              </div>
              <div className="mt-4">
                <label htmlFor="message" className="mb-2 block font-mono-ui text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className={`${fieldClass} resize-none`}
                  placeholder="Tell me what you're building…"
                  maxLength={2000}
                  value={form.message}
                  onChange={update("message")}
                />
                {errors.message ? <p className="mt-1.5 text-xs text-destructive">{errors.message}</p> : null}
              </div>
              <button
                type="submit"
                disabled={sending}
                className="mt-5 w-full rounded-full bg-[image:var(--gradient-primary)] px-7 py-4 text-sm font-semibold text-primary-foreground transition-shadow duration-300 hover:shadow-[var(--shadow-glow)] disabled:opacity-60"
              >
                {sending ? "Sending…" : sent ? "Send another message" : "Send message"}
              </button>
              {sent ? (
                <p className="mt-4 text-center font-mono-ui text-[11px] uppercase tracking-[0.16em] text-accent">
                  Message received — I'll reply shortly
                </p>
              ) : null}
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

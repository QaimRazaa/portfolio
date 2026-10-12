# Project context — Syed Qaim Raza portfolio

**Read this file first in a new chat.** It is the full memory of this project and the Cursor conversation that built it (local rebuild through live Vercel deploy). Prefer this over guessing.

Owner is **not a web developer**. Explain simply. Preview locally at **http://localhost:8080**. Live site: **https://qaimrazadev.vercel.app**

---

## Who this is for

- Person: **Syed Qaim Raza** (navbar: `Syed Qaim Raza.` with mint period)
- Role: Flutter developer, Islamabad, Pakistan
- Email: `qaimr320@gmail.com`
- Phone: `+92 304 000 1572`
- LinkedIn: https://linkedin.com/in/syedqaimrazaa
- GitHub user: **QaimRazaa** (two a’s)
- Resume: `public/Syed-Qaim-Raza-Resume.pdf`

Original Lovable snapshot was rebuilt as this local Vite app. Old Lovable URL was https://qaimrazadev.lovable.app/ — this repo is the source of truth now.

---

## Live + Git (personal account)

| What | Value |
|------|--------|
| GitHub repo | https://github.com/QaimRazaa/portfolio |
| Git remote `origin` | `git@github-personal:QaimRazaa/portfolio.git` |
| **Always push to this remote** | Personal host `github-personal`, user **QaimRazaa** — do **not** push to a work/other GitHub account |
| Vercel project name | `qaimrazadev` (Hobby, team `qaimr320-2616`) |
| **Share this URL** | **https://qaimrazadev.vercel.app** |
| Old Vercel URL (may still work) | https://portfolio-beta-jade-55.vercel.app |
| Do not share | Long URLs like `portfolio-6cj22k2xc-qaimr320-2616s-projects.vercel.app` (one deploy only) |

Push:

```bash
cd /Users/qaimraza/Downloads/portfolio
git add .
git commit -m "Your message"
git push origin HEAD
```

Vercel auto-deploys `main`. After push, wait ~1 minute, then hard-refresh the live URL.

Renaming the Vercel **project** does **not** change the public domain. Domains are added under Vercel → project → **Domains** → **Add Existing** → `something.vercel.app` (do not click **Buy** unless paying for a custom domain).

---

## Local run

```bash
npm install   # first time
npm run dev   # Vite, port 8080, opens browser
npm run build
```

`vite.config.ts`: alias `@` → `src/`, `server.port` 8080.

---

## Stack

Vite + React 19 + TypeScript + Tailwind v4 (`@tailwindcss/vite`) + Framer Motion + Lucide + Zod + Sonner.

Supabase client exists (`src/integrations/supabase/client.ts`) but is **unused** for contact. Contact is **Formspree**.

Fonts (`index.html`): Space Grotesk (display), DM Sans (body), IBM Plex Mono (labels), Devicon CSS from jsDelivr.

---

## Contact / email (Formspree)

- Form: **Email queries**, ID **`meajlyag`**
- Endpoint: `https://formspree.io/f/meajlyag`
- Dashboard: https://formspree.io (account Qaim Raza)
- Code: `src/components/Contact.tsx`

```ts
const FORMSPREE_URL =
  import.meta.env.VITE_FORMSPREE_URL?.trim() || "https://formspree.io/f/meajlyag";
```

**Must use `||` not `??`.** If Vercel injects empty `VITE_FORMSPREE_URL`, `??` keeps `""` and `fetch("")` fails on the **live** site while localhost still works.

Free Formspree: ~50 submissions/month. Ignore **Upgrade** (redirect, templates, HTTP API). Not needed.

Spam filter may reject gibberish (`sssd`, `dsdsds`). Test with a real sentence.

Optional: Settings → Restrict to Domain → `qaimrazadev.vercel.app` (no `https://`). Paid locks on Redirect — skip.

Do **not** put Gmail App Passwords in the frontend.

---

## Site map (page order)

Navbar: About, Projects, Experience, Skills, Contact + theme toggle + Hire me.

1. **Hero** — charcoal/mint, clean inline location/hire labels (no pill borders), name in `font-display` with outlined mint `text-stroke` on **Raza** (matches About **hold up.**), typewriter phrases, stats, Hire me / Download CV / View work, socials, circular portrait (`src/assets/qaim-portrait.png`), mint dots on circle, `developer.dart` snippet pulled up over photo (`-mt-24` / `sm:-mt-28`), floating Dart/Flutter words, **marquee** strip of skills with Devicon, normal first-letter capital casing (no all-caps), frosted background strip.
2. **About** — Matches Contact/Hero: left-aligned **01 / about**, big headline “Cross-platform apps that” + outlined **hold up.**, bio from `profile.about`, four points as a **mint timeline**. Right: trimmed `about.dart` glass code panel (4 lines) + `education.dart` (BS CS, Virtual University of Pakistan, Jan 2023 — Expected 2027). File: `src/components/About.tsx`.
3. **Projects** — 2 col tablet / 3 col wide, 7 cards (see below). Clean cards with tag, title, description, key points, stack tags, and link buttons. Moonlight includes **App Store** (`https://apps.apple.com/us/app/moonlight-manifest/id6812325317`) + GitHub. Mockups: Moonlight (`moonlightmockup.png`), Sehat Ke Baat (`sehatkebaatmockup.png`), GRIT (`gritmockup.png`), Umrah (`umrahhubmockup.png`). Image fills the 16/9 box with `object-cover`.
4. **Experience** — alternating timeline (desktop), left timeline (mobile), mint briefcase dots, scroll fade/slide.
5. **Skills** — “Skills in orbit”: three rings of Devicon logos, proof list, text-only chips under (no mixed logos on chips).
6. **Contact** — big headline “Let’s ship something worth” + outlined **shipping.**, Think/Build/Ship, Formspree form.
7. **Footer** — 01 GitHub, 02 LinkedIn, 03 Email.

**Navbar:** Floating frosted glass capsule (`bg-card/50 backdrop-blur-md border border-border/60 shadow-md` at top, elevating to `bg-card/85 backdrop-blur-xl shadow-lg` on scroll) with segmented inner links pill and mint hover glows.

**Scroll rope:** `src/components/effects/ScrollRope.tsx` — mint fiber on the left, grows with scroll. Shown on **mobile too** (`w-8` phone, wider desktop). `main` has `pl-7 sm:pl-0` so text is not under the rope. No Spider-Man figures.

**Not shipped:** letter-drop physics on the name (reverted after a syntax error from duplicate code in `DropLetters.tsx`). Do not bring that back unless asked.

---

## Projects (current)

All in `src/data/site.ts` + mockups in `src/assets/`. **News App removed.** No ECommerce. Travel booking replaced by Umrah. Project cards show link buttons again (Moonlight: App Store + GitHub).

| Title | Image key | Asset |
|--------|-----------|--------|
| Moonlight | moonlight | moonlightmockup.png |
| Sehat Ke Baat | sehat | sehatkebaatmockup.png |
| Umrah App | umrah | umrahhubmockup.png |
| Harmony Gym | harmony | harmony-gym.png |
| GRIT | grit | gritmockup.png |
| Home Water System | water | home-water.png |
| Crypto Tracker | crypto | crypto-tracker.png |

---

## Theme

- Default **dark**. Toggle sun/moon in navbar. Saved as `localStorage` key **`portfolio-theme`**.
- `index.html` inline script applies class before paint (avoids flash).
- `src/theme/` — ThemeProvider, apply-theme, constants.
- `src/hooks/use-theme.ts`
- `src/components/theme/ThemeToggle.tsx`
- Tokens: `src/styles/theme.css` (`html.light` / `html.dark`), rest `src/styles/globals.css`.
- Light mode: off-white, darker green for readable accent text.
- Hardcoded `#222` / `#1a1a1a` on cards were moved to `bg-card` / `bg-secondary` / CSS vars (`--hero-circle`, etc.).

---

## Skills / icons

- **Orbit + marquee:** Devicon classes in `src/components/skills/SkillMark.tsx` (e.g. `devicon-dart-plain colored`). CSS in `index.html` from `cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css`.
- **Do not** put logos on every skill chip — many items (OOP, MVVM, Clean Architecture, Dio, Hive, GetX, Riverpod, Stripe, AI Integration) have **no official Devicon**. Mixed chips looked bad; chips are **text only**.
- Extra logos: [simpleicons.org](https://simpleicons.org), [devicon.dev](https://devicon.dev). Stripe: Stripe brand page. Riverpod: riverpod.dev. Clean Architecture / “AI Integration” are not brands.
- Mint ✦ placeholders and Lucide fallbacks for those four were **removed** from the marquee (user asked twice).
- Old SVGs may still sit in `public/skills/` from an earlier attempt; orbit uses Devicon now.

Orbit layout: `src/components/skills/SkillOrbit.tsx` — icons must sit **on** the rings (rotate + translate radius, 44px icon, container `aspect-square max-w-[420px]`). Skills section should **not** `overflow-hidden` in a way that clips the outer ring.

---

## Design taste (learned)

- Charcoal `#1a1a1a`, mint `#7cf3a0` (dark). Keep brand; don’t go full black/white/red brutalist or superhero web.
- Contact: **option 1** — same mint/dark, bigger headline, outlined last word, mono labels. Do not copy another person’s email/footer.
- Tight spacing (user asked to reduce padding globally and on project cards).
- Portrait: larger in a slightly smaller circle; mint dots **on** the circle (right dot was too far out).
- Equal space above/below the hero marquee.
- Scroll-in cards (CSS `.reveal` + IntersectionObserver in `FadeIn`, not Framer `whileInView` — that fired too early because of overflow).
- Owner previews at localhost:8080 **before push** (`npm run dev` → http://localhost:8080). Optional closer-to-live check: `npm run build` then `npm run preview`. After image/CSS changes, **Cmd+Shift+R**.
- About: keep timeline + dart panels. Do **not** restore equal 2×2 icon cards unless asked.
- Moonlight project image: keep the multi-phone collage filling the card (`object-cover`, `scale-[1.10]`). Don’t switch back to contain or the old single-phone PNG unless asked.

---

## Experience roles (data)

1. Wrapify Solutions — Flutter Developer — May 2026–Present — Remote
2. Orazone Technologies — Flutter Developer — Oct 2025–May 2026 — On-site
3. Wrapify Labs — Flutter Developer & Instructor — Feb 2026–Apr 2026
4. Wrapify Solutions — Intern — Sep 2025–Dec 2025
5. Al Qaim International — Intern — Apr 2025–Jun 2025

---

## Folder map

```
CONTEXT.md                  this file — read first in a new chat
README.md                   short pointer to CONTEXT.md
src/App.tsx                 ThemeProvider, rope, sections
src/main.tsx                imports styles/globals.css
src/data/site.ts            all copy, jobs, projects, skills
src/components/             Navbar, Hero, About, Projects, Experience, Skills, Contact, Footer
src/components/effects/     ScrollRope.tsx
src/components/skills/      SkillMark.tsx, SkillOrbit.tsx
src/components/theme/       ThemeToggle.tsx
src/theme/                  ThemeProvider, apply-theme
src/hooks/                  use-theme, use-typewriter
src/styles/                 globals.css, theme.css
src/assets/                 portrait + project mockups
public/                     resume PDF, optional /skills SVGs
supabase/                   leftover config; contact does not use it
```

Alias: `@/` → `src/`. `tsconfig.json` `paths` only (no deprecated `baseUrl`).

---

## Env

`.env.example`:

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_FORMSPREE_URL=https://formspree.io/f/meajlyag
```

On Vercel: if `VITE_FORMSPREE_URL` exists and is **empty**, delete it (or the `||` fallback in Contact.tsx handles it after the fix commit). Do not commit real secrets.

---

## Conversation timeline (this project)

1. Local portfolio from Lovable; iterate look, projects, layout.
2. Hero: centered circle portrait, mint dots, dart snippet overlapping photo.
3. Section order: Hero → About → Projects → Experience → Skills → Contact.
4. Remove News App; smaller project cards; less inner/outer padding; less section spacing sitewide.
5. Navbar full name Syed Qaim Raza.
6. Contact email: explained why App Passwords are unsafe; Formspree chosen; user created form `https://formspree.io/f/meajlyag`; wired POST JSON; confirmed working **on localhost**.
7. Experience: alternating timeline + scroll animation.
8. Confirmed responsive (phone hamburger, stacked hero, etc.).
9. Bigger portrait / smaller circle; marquee equal vertical gap.
10. Light mode + theme folders.
11. Contact restyle (orbit-adjacent brutalist *idea*): outlined “shipping.”, mono, keep form.
12. Rope: mint scroll-rope only (not the spider-web screenshot). Then letter-drop **A** added, **reverted** after `DropLetters.tsx` duplicate `return` crash. Rope only.
13. Skills: cards then orbit (idea only) + proof chips; mixed chip icons removed; orbit alignment fixed; Devicon for orbit; marquee Devicon; mint ✦ and Lucide placeholders removed.
14. `baseUrl` deprecation warning explained and removed.
15. Deploy: GitHub **QaimRazaa/portfolio** via **`github-personal`**, Vercel Hobby, 2FA authenticator required, live **qaimrazadev.vercel.app**.
16. Form on live failed: empty `VITE_FORMSPREE_URL` at build; fixed `||` fallback; pushed.
17. Formspree Settings “Upgrade” is paid extras — ignore; test with real words not spam.
18. Rope hidden on mobile (`hidden md:block`) — shown again, thinner, content `pl-7` on small screens; pushed.
19. Wrote **`CONTEXT.md`** (full project + chat memory) and pointed **README.md** at it; committed and pushed to personal `origin`.
20. About restyle: user said the four cards looked generic. Replaced with Contact-style headline, timeline of `aboutCards`, `about.dart` + `education.dart` panels. Preview locally first, then **push** (`0d3ee25` Restyle About…). Live after Vercel: https://qaimrazadev.vercel.app `#about`.
21. User asked how to check the site before GitHub: local `npm run dev` on port 8080, then push.
22. Cursor popup **“Background terminal is still running”** = Vite preview is still on. **Cancel** keeps http://localhost:8080; **Change Anyway** kills it. `npx vite --port 8080` / `npm run dev` is the local site, not a crash.
23. Moonlight: user supplied new collage mockup. Replaced `src/assets/moonlight.png`. First used `object-contain` (gaps); user said **fill the box** → `object-cover`. Edges looked bad (grey padding) → zoomed too far (`scale-[1.28]`) → zoomed out stepwise; landed on **`scale-[1.10]`** in `Projects.tsx`. Preview locally first, then push `5d8efec`.
24. Agent-started Vite on 8080 was later **aborted**; local preview stops until `npm run dev` again. Live site is unaffected.
25. Four project mockups updated with new assets (`moonlightmockup.png`, `sehatkebaatmockup.png`, `gritmockup.png`, `umrahhubmockup.png`). Old unused mockup PNGs removed.
26. Project cards: removed GitHub repository links section from all cards.
27. Hero name & badges: added `font-display` (Space Grotesk) to name, added mint `text-stroke` outline to "Raza" (matching About "hold up."), and removed pill borders/backgrounds from location and hire badges.
28. Skills marquee: updated typography to `font-display`, removed all-caps `uppercase tracking-[0.25em]`, used first-letter capitalization, and added subtle frosted background strip.
29. Navbar: redesigned into a floating frosted glass capsule that stays visible and defined both at top and scrolled, with segmented nav links pill and glow effects on "Hire me".
30. About & Resume: trimmed `about.dart` (removed `owns`, `cares`, `extras`), and updated `public/Syed-Qaim-Raza-Resume.pdf` with the latest 1-page Flutter Developer CV. Pushed to `origin/main` (`d91f4aa`, `6b335bc`).

---

## Agent rules for the next chat

- Do not claim the site is fully QA’d on every device; build/tsc have passed; email worked locally then needed a live Formspree URL fix.
- Do not reintroduce DropLetters, mint ✦ marquee stars, mixed skill-chip logos, or the old About 2×2 Lucide icon cards unless the user asks.
- Do not copy other people’s portfolios (emails, Nepal, Instagram, Spider-Man).
- Push only to `origin` → `git@github-personal:QaimRazaa/portfolio.git`.
- Only commit when the user wants a change live (or they ask to commit).
- Owner: simple language, complete sentences, lead with the answer.

---

## Quick “is it live?”

- Site: https://qaimrazadev.vercel.app  
- Form: Formspree `meajlyag` → `qaimr320@gmail.com`  
- After code changes: commit, `git push origin HEAD`, wait for Vercel Ready, Cmd+Shift+R.

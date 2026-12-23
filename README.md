# Interface Studio

An agent skill for designing and building website and app interfaces with you, from the first brief to a developer handoff.

Most AI-built interfaces go wrong in one of two ways: they look generic, or they take several expensive rebuilds to get right. Interface Studio fixes both by **settling the direction cheaply first, building once, then refining with small, batched edits**. It doesn't do every job itself: it orchestrates a set of expert design skills and UI libraries, calling one at a time and keeping a shared brief.

Works with any agent that supports skills (Claude Code, the Claude app, Codex, Cursor and others).

---

## What it does

```
Interview → Research → Direction → Lock → Screens → Build → Self-check → Refine → Polish → Handoff
```

| Phase | What happens |
|---|---|
| **Interview** | One prefilled form, asked once. Covers what to build and why, core features, what "finished" looks like, any brand material or design system, and whether you want a quick **demo** or the real **implementation** |
| **Research** | 3–5 outside references studied, at least one from outside the category, one picked as the primary style, plus a list of the patterns everyone in the category uses (so it knows what to break) |
| **Direction** | Ideas are tested for sameness in plain text, then **4 distinct directions**, one of them a deliberate convention-breaker, are drafted on a canvas you can edit by hand (Claude's built-in design, Open Design or Figma, otherwise HTML) |
| **Lock** | Type, spacing, colour and motion tokens, plus a `DESIGN.md`. The UI library is themed from the tokens, never shipped with its default look |
| **Screen inventory** | You confirm the list of screens and flows; the most important one is built first |
| **Build** | Every state included (empty, loading, error, success), with stable `data-component` IDs you can point at |
| **Self-check** | Every project has a quality bar, by default the standard of a $10k website from a professional studio. You can change it in the brief. Playwright screenshots at 4 widths, flows, reduced motion and a visual diff, a check for floating buttons that cover text, then an independent reviewer that didn't build the screens and a free rule-based detector, all before you see anything |
| **Refine** | Cheapest way first: direct edits on the canvas, point at a component ID, quick-action chips, annotated screenshots, then chat. Changes are batched, sized, snapshotted and re-checked |
| **Polish** | Checked against your definition of "finished", then motion is added and reviewed |
| **Handoff** | Data contract, component map, states, end-to-end tests, a README, and the design system saved for next time |

It also has two shorter entry modes: **Direct**, when you already have a detailed spec or a reference to match, and **Upkeep**, for improving an existing UI without replacing its system.

### How it keeps usage down

- Only the current phase's rules are loaded, not the whole skill.
- The direction is chosen from cheap samples before any real build.
- Edits are batched and scoped to the components you tagged.
- It fixes its own findings in at most two automatic rounds, keeps the best version, and suggests wrapping up after about 5 rounds of your changes.

### The experts it orchestrates

Each decision has one lead, so experts don't fight:

- **Interface Studio itself** leads the direction, so nothing asks you the same questions twice.
- **[impeccable](https://github.com/pbakaus/impeccable)** leads the build, and its free detector flags AI tells.
- **[taste-skill](https://github.com/Leonxlnx/taste-skill)** gives a second opinion when directions feel too similar.
- **[Emil Kowalski's skills](https://github.com/emilkowalski/skills)** lead motion, component feel and UI library choice.

Specialists are loaded only when the brief calls for them: GSAP and transitions.dev for motion, scroll-craft for scroll-driven pages, MengTo's skills for 3D, Mapbox cartography for maps, stageshow for product demos, Cloudflare's web-perf and Google's Modern Web Guidance for checks.

UI libraries are picked per project from a catalog that includes shadcn/ui, Radix, Base UI, Sonner, cmdk, NumberFlow, Magic UI, Aceternity UI, daisyUI, HeroUI and Ant Design.

**Images** come from your own photos first, then an image tool you have connected, then Codex's `$imagegen` skill if Codex is installed and you say yes, then free stock photos. If none of those works, you get a labelled placeholder and a description of the missing shot.

**None of these are required.** If an expert isn't installed, the skill falls back to its own rules for that phase and keeps going. Optional tools (Figma, Open Design, Chrome DevTools, Blender, Mobbin and others) are detected, never demanded, and each is suggested at most once.

---

## Install

### Option 1: let your agent set it up (recommended)

Clone or download this repo, then give your agent the `interface-studio` folder and say:

> Set up the interface-studio skill in this folder.

The agent follows [`SETUP.md`](interface-studio/SETUP.md). It asks once how much to install, then:

1. Copies the skill into **its own** global skills folder.
2. Installs the expert skills globally with the [skills CLI](https://www.npmjs.com/package/skills).
3. Installs Playwright's browser for the self-check.
4. Adds Chrome DevTools for agents, backing up any config file before editing it.
5. Lists the account-based tools (Figma, Mobbin and so on) that you can connect yourself.
6. Verifies everything and reports what's installed and what isn't.

Install tiers:

| Tier | Includes |
|---|---|
| **Core** | The skill, impeccable, taste-skill, Emil Kowalski's skills, Vercel's web design guidelines, Playwright |
| **Everything** | Core, plus motion, specialist and checking skills and Chrome DevTools for agents: about 30 skills in all, only the ones the workflow uses |

**Requirements:** Node.js 22.20 or newer, npm and git.

### Option 2: install just the skill

```bash
npx skills@latest add https://github.com/EdmurFilho/interface-studio-skill -g
```

Or copy the `interface-studio` folder into your agent's skills folder by hand (for Claude Code, `~/.claude/skills/`). The skill works on its own and suggests the core experts the first time it runs.

---

## Usage

Just describe what you want to build:

> Design a landing page and checkout for a houseplant subscription brand. Brand kit is in `/brand`.

> Redesign the settings screens in this app. They feel cluttered.

> Build this dashboard to match the attached Figma frame.

The skill picks the entry mode, asks only for what's missing, and works in a `design/` folder in your project:

```
design/
  brief.md        the shared brief and an append-only log
  tokens/         colour, type, spacing, motion
  research/       references and mood board
  directions/     the 4 samples; the chosen one is marked
  checks/         Playwright scripts and screenshots
  images/         prompts and tries for generated images
  snapshots/      one per edit batch, for rollback
  handoff/        data contract, component map, states, README
  prototype/      demo mode only
```

### Asking for changes

After each review you can:

- **Edit on the canvas** directly, with no model call.
- **Point at a component** by its ID: "make `plan-card` less tall".
- **Pick a chip** from the 3–4 suggested next tweaks.
- **Send an annotated screenshot.**
- **Just say it:** "it feels too busy", "more premium", "punchier". The skill maps vague feedback to concrete changes.

---

## Repo layout

```
interface-studio/
  SKILL.md          the orchestrator: workflow, rules, subagent guide
  routing.md        which expert or optional tool to use, and when
  SETUP.md          setup instructions any agent can follow
  references/       one rules file per phase, loaded only when needed
    interview.md  research.md  direction.md  build.md  check.md
    polish.md     handoff.md   upkeep.md     shared.md
    canvas.md     libraries.md   images.md
  scripts/
    covered-text.js   finds floating elements that cover text
  templates/
    brief.md        the shape of the project brief
evals/            compare two versions of the skill; not loaded by it
```

### Changing the skill

One good run doesn't prove a change helped. [`evals/`](evals/README.md) has three fixed briefs, a run sheet and a script that builds a blind side-by-side page, so you can compare the old and new versions.

---

## Credits

Interface Studio stands on the work of the people behind the skills and libraries it routes to, including pbakaus/impeccable, Leonxlnx/taste-skill, emilkowalski/skills, Jakubantalik/transitions.dev, greensock/gsap-skills, MengTo/Skills, mapbox/mapbox-agent-skills, benjitaylor/skills, nateherkai/scroll-craft, vercel-labs/agent-skills, cloudflare/skills, GoogleChrome/modern-web-guidance, Playwright and the Open Design project. Each one keeps its own license; this repo contains only the orchestration skill.

## License

[MIT](LICENSE)

# Interface Studio

An agent skill for designing and building website and app interfaces with you, from the first brief to a developer handoff.

It gives the agent a clear goal, a few firm rules and good advice to draw on. How to get there is up to the agent; which direction to build is up to you.

Works with any agent that supports skills (Claude Code, the Claude app, Codex, Cursor and others).

---

## What it does

- **Goal:** the best interface for your brand and job, on par with a $10k website from a professional studio unless you set another bar.
- **Firm rules:** nothing invented, the main task comes first, nothing covered or cut off, demos that do what they say, clear payment terms, basic accessibility, and asking before spending money or sending your files anywhere.
- **Websites and apps:** the agent works out which one you're making and uses the guide for it. Apps get advice on flows, data, states and speed of use; websites on story, proof and selling.
- **Your choice:** the agent shows you directions that differ in idea, and you pick or mix before it builds.
- **Finish:** a separate pass for the details, and an independent review by someone who didn't build it.
- **Advice, not steps:** design notes, page checks and expert skills are there when they help. The agent can ignore them for a better idea.

It also handles redesigns, small improvements, building to a spec, and plain critiques.

### Experts it can use

[impeccable](https://github.com/pbakaus/impeccable) for craft, [taste-skill](https://github.com/Leonxlnx/taste-skill) for a second opinion, [Emil Kowalski's skills](https://github.com/emilkowalski/skills) for motion and component feel, and specialists for scroll, 3D, maps and performance. The full list is in [`routing.md`](interface-studio/routing.md).

**Images** come from your own photos first, then an image tool you have connected, then Codex's `$imagegen` skill if Codex is installed and you say yes, then free stock photos. If none of those works, you get a labelled placeholder and a description of the missing shot.

**None of these are required.** Optional tools are detected, never demanded, and each is suggested at most once.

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

The agent asks only for what's missing and keeps its design work in a `design/` folder in your project.

Ask for changes however you like: edit on the canvas, name a component, send an annotated screenshot, or just say "it feels too busy".

---

## Repo layout

```
interface-studio/
  SKILL.md          the goal, the firm rules and how to work with the user
  routing.md        expert skills and optional tools
  SETUP.md          setup instructions any agent can follow
  references/       opened only when useful
    craft.md      check.md      images.md
    canvas.md     libraries.md  handoff.md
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

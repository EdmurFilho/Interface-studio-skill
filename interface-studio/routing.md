# Routing

The orchestrator reads this file to decide which expert, library or tool to load. Load one expert at a time. Read its SKILL.md before calling it; the summaries here are only for orientation.

---

## 1. Routing table

| When | Call | Why |
|---|---|---|
| Every project | impeccable + taste-skill | Committed direction, no generic looks |
| Picking the UI library | pick-ui-library (Emil) + the catalog below | Trusted libraries, not hand-built or abandoned ones |
| Existing design system found | impeccable document | Extend it; don't replace it |
| Showing direction samples | prototype (Emil), or the drafting canvas (section 4) | Several versions the user can switch between |
| A standard surface (dashboard, pricing page, login flow, mobile onboarding, SaaS landing, waitlist) | Open Design's scenario skill for it, if installed | A proven structure to start from; still apply the locked identity |
| The user names a brand or site to match | brand-extract (Open Design), or impeccable document for their own code | Pull colours, type and logo from a live site into a draft DESIGN.md |
| Scroll-driven landing page or portfolio | scroll-craft | Pinned sections, video scrub, its own checks |
| 3D scene or product object | MengTo skills | Three.js materials, lighting, camera tours |
| 3D asset or rendered visual needed | Blender MCP (if present), then MengTo skills to put it on the page | Custom renders and GLB models without paid generators |
| Maps | mapbox-cartography | Map style, colour, label hierarchy |
| Product demo for a landing page or docs | stageshow | Faux UI stills and cursor demos |
| React animation | /motion (motion.dev) | Springs, performance audit |
| CSS micro-interactions | transitions.dev | Dropdowns, modals, tabs, motion tokens |
| Timelines or scroll animation | GSAP skills | ScrollTrigger, timelines |
| Several things animate together | choreograph (Emil) | What leads, what follows, what stays still |
| Mobile web target | mobile-native (Emil) | Tap states, safe areas, 100vh, input zoom |
| Writing web platform code | Modern Web Guidance | Modern CSS/HTML instead of legacy JS; respects the Baseline target |
| Before every review | Playwright render check, then the independent review, then impeccable's detector (all in `check.md`) + break-ui on new components | Honest verdict, AI tells, worst-case data. Don't also run impeccable critique; it repeats the review |
| Any animation added | review-animations (Emil) | Strict craft bar for motion |
| User corrects the design | learn-taste (Emil) | Turns corrections into lasting DESIGN.md rules |
| Before handoff | Cloudflare web-perf + web-design-guidelines + impeccable audit | Core Web Vitals, guidelines, accessibility |
| Saving the design system | impeccable extract + DESIGN.md (see handoff.md) | Reusable, portable tokens and components |
| Nothing narrower fits | impeccable | Fallback |

**One lead per decision:**
- impeccable leads direction and build.
- taste-skill supplies style registers.
- Emil's skills lead motion and component feel.

---

## 2. UI library catalog

Pick **one** styled system per project. Theme it from the locked tokens; never ship its default look.

| Role | Libraries | When |
|---|---|---|
| Headless primitives | Radix · Base UI | Under the styled system; accessible behavior |
| Styled system (pick one) | shadcn/ui · coss ui · HeroUI · Align UI | React + Tailwind products |
| Agent-ready system | Astryx (Meta, beta) | Product UI only, under conditions (see below) |
| CSS-class system | daisyUI | Any framework, fast theming |
| Enterprise, data-dense | Ant Design | Admin panels, big tables and forms |
| Specialist components | Sonner · Vaul · cmdk · NumberFlow | Toasts · drawers · command menu · animated numbers |
| Effect blocks | Magic UI · Aceternity UI · 21st.dev · Beautiful UI · RareUI | Marketing pages only; restyle to the tokens; use sparingly |
| Animation | Motion · GSAP | Motion for React UI; GSAP for timelines and scroll |

### Astryx: conditions

Astryx is strong for agents: 150+ accessible components, themes, and a CLI/MCP the agent can query instead of guessing props. The risk is sameness. Every app on its default theme looks like the same app. So:

**Offer it only when:**
- the product is app or tool UI (dashboards, internal tools, admin), where consistency matters more than uniqueness
- the stack is React and the user is fine with StyleX instead of Tailwind
- the user accepts that it's in beta

**Never use it for:**
- marketing sites, portfolios or landing pages: use the styled system + effect blocks instead

**When you use it:**
- Theme it from the locked tokens on day one (colours, type scale, radius, spacing, motion). Never start from a stock theme.
- Uniqueness comes from the hero visual, imagery, motion motifs and copy, which Astryx doesn't touch.

The same rule applies to shadcn/ui. Its default look is just as recognizable as Astryx's.

---

## 3. Optional tools (MCPs and setup-dependent skills)

**Never assume these exist.** Many need an account, a paid plan, a desktop app or project setup.

The rules:
1. **Detect, don't ask.** Check which MCP tools the session has, and look at the project (`components.json`, `.storybook/`, `package.json`, a Figma link in the prompt).
2. **If present, use it.** If absent, use the fallback. Never block a phase on a missing tool.
3. **Suggest only when it's worth it.** At most once per tool, at the phase where it pays off. Give one line on what it gains and one line on the setup cost. The user decides.
4. **Record the answer in `design/brief.md`,** so the skill never asks again in this project.
5. **Never suggest installing something just to satisfy the skill.** Example: don't add Storybook to a project only so Storybook MCP can run.

| Tool | Detect by | Suggest when | Fallback |
|---|---|---|---|
| **Figma MCP** (+ Code Connect) | Figma tools in session; a figma.com link; user mentions Figma | Interview or direction, if the user designs in Figma or wants to edit drafts by hand (see section 4) | HTML direction samples the user picks between |
| **Chrome DevTools for agents** | DevTools MCP tools in session | Before handoff, if absent and performance matters; Cloudflare web-perf needs it | Playwright (always the baseline) + Lighthouse via npx |
| **Design-system linter** (onsystem, Deslint) | Already in devDependencies or MCP config | Locking tokens, in implement mode with a React design system | AI-tells checklist + a grep for raw hex/px values in changed files |
| **Modern Web Guidance** | Skill installed | Build, if absent; free, no account | Built-in guidance; still set a Baseline target in the brief |
| **shadcn MCP** | `components.json` exists, or shadcn tools in session | Build, when the project uses shadcn/ui | shadcn CLI (`npx shadcn add`) |
| **Storybook MCP** | `.storybook/` exists and the project is React | Only if Storybook already exists | Self-check states by rendering each one |
| **Mobbin MCP** | Mobbin tools in session | Research, for app flows; needs an account | Web research of shipped apps |
| **Open Design** (local app, Apache-2.0) | Open Design MCP in session, `od` on PATH, or the app installed (Windows: `%LOCALAPPDATA%\Programs\Open Design`; macOS: `/Applications/Open Design.app`) | Direction, when the user wants a design canvas and Claude's built-in design isn't available (see section 4) | HTML direction samples |
| **Blender MCP** (local, free) | Blender tools in session | Only when the brief calls for 3D or custom renders: a product hero render, a turntable or loop, a GLB model for a Three.js scene, device or packaging mockups. Slow and heavy, so never for flat UI | Real photos, the user's own assets, or a CSS/SVG treatment |
| **Higgsfield MCP** | Higgsfield tools in session | Only if the user wants custom hero media; costs credits | Real photos, Pexels, the user's own assets |
| **UI UX Pro Max** | Skill installed | Direction, when the user has no references at all | taste-skill style registers |

---

## 4. Drafting canvas at the start

**Showing the directions on a canvas is the expected path, not an extra.** A canvas lets the user compare the 4 directions side by side, comment on them and edit them by hand, which is the cheapest kind of change. Fall back to HTML samples only after you've actually checked for a canvas, and record in the brief what you checked and what you found.

| Order | Canvas | How to check | What to do |
|---|---|---|---|
| 1 | **Claude's built-in design** (formerly the standalone Claude Design, closed December 2026) | A Design artifact type in your tools (claude.ai or the desktop app), or `/design` in Claude Code | Draft the 4 directions as Design artifacts; the user edits by hand, comments and picks |
| 2 | **Open Design** | Its MCP tools in your session; `od` on PATH; or the app installed (Windows: `%LOCALAPPDATA%\Programs\Open Design`; macOS: `/Applications/Open Design.app`) | **Connected:** draft there directly. **Installed but not connected:** offer to connect it (Open Design's MCP server, read-only by default), or ask the user to open the app so you can draft there and read the result back from its project files. **Not installed:** suggest it once, as the default canvas: it's free and open source (Apache-2.0), needs the desktop app (macOS/Windows) or Docker, plus a coding-agent CLI or an API key |
| — | **Figma** | Figma tools in your session, a figma.com link, or the user mentions Figma | Its own path, see below |
| 3 | **HTML samples** | Only when there's no canvas, and the user declined or can't use Open Design | prototype (Emil), one file per direction in `design/directions/`, all four viewable side by side |

**When you can't see the user's apps.** If you're in a sandbox, VM or container and can't look for installed apps, don't conclude that there's no canvas. Ask the user in the discovery form: "Do you have Claude's built-in design or Open Design available?"

**Figma path** (detected, or the user accepts the suggestion):
1. **Pull in what exists.** Read the user's frames, components and variables first; treat them as the first direction input.
2. **Draft in Figma.** Push the direction samples as editable frames; the user tweaks type, colour and layout by hand, with no model call.
3. **Lock from Figma.** Read the edited direction back and lock the tokens from it.
4. **Map components.** If Code Connect is set up, Figma components map to real code components, so the build reuses them.

## 5. "You say" → "Reach for"

Map a free-chat request to the cheapest expert that fixes it.

| You say | Reach for |
|---|---|
| "It looks generic" | taste-skill + impeccable bolder |
| "It's too busy" | impeccable quieter or distill |
| "The animation feels off" | review-animations (Emil) |
| "It stutters" | animation-performance (Emil) + /motion audit |
| "Should this move?" | find-animation-opportunities (Emil) |
| "Feels weird on my phone" | mobile-native (Emil) |
| "It breaks with long names" | break-ui (Emil) |
| "It loads slowly" | Cloudflare web-perf |
| "I can't describe what I want" | prototype detour, or animation-vocabulary (Emil) |
| "Don't do that again" | learn-taste (Emil) |

# UI libraries

Load when choosing the UI library, at the end of the direction phase. Part of the frontend design skill; the orchestrator loads only the files the current phase needs.

Pick **one** styled system per project. Theme it from the locked tokens; never ship its default look.

| Role | Libraries | When |
|---|---|---|
| Headless primitives | Radix · Base UI | Under the styled system; accessible behavior |
| Styled system (pick one) | shadcn/ui · coss ui · HeroUI · Align UI | React + Tailwind products |
| Agent-ready system | Astryx (Meta, beta) | Product UI only, under conditions (see below) |
| CSS-class system | daisyUI | Any framework, fast theming |
| Enterprise, data-dense | Ant Design | Admin panels, big tables and forms |
| Specialist components | Sonner · Base UI Drawer · cmdk · NumberFlow | Toasts · drawers · command menu · animated numbers. Vaul has had no release since 2024; keep it only where a project already uses it |
| Effect blocks | Magic UI · Aceternity UI · 21st.dev · Beautiful UI · RareUI | Marketing pages only; restyle to the tokens; use sparingly |
| Animation | Motion · GSAP | Motion for React UI; GSAP for timelines and scroll |

### Astryx: conditions

Astryx is strong for agents: 150+ accessible components, themes, and a CLI/MCP the agent can query instead of guessing props. The risk is sameness. Every app on its default theme looks like the same app. So:

**Offer it only when:**
- the product is app or tool UI (dashboards, internal tools, admin), where consistency matters more than uniqueness
- the stack is React 19 or later. It's built with StyleX, but you can style it with Tailwind or plain CSS
- the user accepts that it's in beta, and that its `init` command adds text to `AGENTS.md` or `CLAUDE.md`

**Never use it for:**
- marketing sites, portfolios or landing pages: use the styled system + effect blocks instead

**When you use it:**
- Theme it from the locked tokens on day one (colours, type scale, radius, spacing, motion). Never start from a stock theme.
- Uniqueness comes from the hero visual, imagery, motion motifs and copy, which Astryx doesn't touch.

The same rule applies to shadcn/ui. Its default look is just as recognizable as Astryx's.

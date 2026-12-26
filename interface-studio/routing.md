# Experts and optional tools

Other skills and tools that can help. Use one when it would make the result better, not because it's listed. None is required. If one is missing, carry on without it.

## Working with experts

- Read an expert's `SKILL.md` before using it. If it won't start as a skill, open the file directly from the skills folder.
- Experts advise and you decide. The user's choices and the chosen direction win over any expert's rules.
- You talk to the user. Don't let an expert start its own interview or its own round of directions. impeccable does both by default: tell it the direction is settled, or use only its `reference/craft-floor.md`.
- Two experts on the same question usually make the result more average. Pick one.

| When | Expert |
|---|---|
| Craft and build quality; documenting a design system | impeccable |
| A second opinion on directions | taste-skill (installs as `design-taste-frontend`). Ask it for critique only: it has its own build process and layout quotas |
| How the best products solve one component or flow | ui-research (Emil Kowalski) |
| Trying versions of one component | prototype (Emil Kowalski) |
| Component feel and motion | emil-design-eng, choreograph, review-animations, improve-animations, find-animation-opportunities, animation-performance (Emil) |
| Timelines and scroll-driven pages | GSAP skills, scroll-craft |
| React animation; small CSS transitions | motion (motion.dev); transitions.dev |
| 3D scenes and product objects | MengTo skills, Blender MCP |
| Maps; product demos | mapbox-cartography; stageshow |
| Phone web apps; drag, swipe and sheets | mobile-native; gestures (Emil) |
| Animations that jump or block when interrupted; content that jumps while loading | interrupt-ui; fix-layout-shift (Emil) |
| Worst-case data | break-ui (Emil) |
| Choosing a UI library | pick-ui-library (Emil), `references/libraries.md` |
| Modern CSS and HTML; speed; interface guidelines | modern-web-guidance; web-perf (Cloudflare); web-design-guidelines |
| Making the user's corrections last | learn-taste (Emil) |

## Optional tools

Check which ones you have instead of asking. Suggest a missing one only if it would clearly help, at most once, with its gain and setup cost. Never install something just to satisfy this skill.

| Tool | Good for |
|---|---|
| Claude's built-in design, Open Design, Figma | Directions the user can edit (`references/canvas.md`) |
| Mobbin | How shipped apps handle a flow |
| Playwright | Screenshots and flow checks |
| Chrome DevTools for agents | Performance traces and live debugging |
| shadcn MCP, Storybook MCP, a design-system linter | Projects that already use them |
| Image tools, Blender, Codex | Missing images (`references/images.md`) |

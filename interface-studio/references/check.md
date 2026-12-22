# Self-check

Load when before every review and before handoff. Part of the frontend design skill; the orchestrator loads only the file for the current phase.

Conversion figures quoted from creators are unverified claims. Contrast follows WCAG: 4.5:1 for normal text, 3:1 for large text (AA).

## Self-check

**Judge against a target**
- Compare section by section against the chosen reference, with pass/fail judges. An open-ended "improve this" loops forever.
- Glance test: where does the eye land first and second, and what gets missed?
- Test clarity with a first-time viewer.

**Test like a user**
- Review in a real browser.
- Click every flow.
- Check every breakpoint and a real phone.
- Turn the screenshot loop off for animated backgrounds.

**Finish**
- Batch all findings into one fix request, then do a final pass.
- Treat speed, accessibility (alt text, keyboard navigation, WCAG contrast) and SEO as baseline. Compress assets.

### AI tells to flag

**Type and color**
- One default font everywhere.
- An indigo-to-violet gradient, or any decorative gradient.
- A different accent color on every card, or brand color flooding surfaces.
- Pure black and white everywhere.
- Harsh black shadows, heavy glows and blur.

**Layout and components**
- Exactly three identical feature cards.
- Mixed radii, nested cards, cards with both fill and stroke.
- Black borders, stray dividers, uneven gaps between sections.
- Sections stitched from unrelated templates.
- Everything equally big.

**Content and imagery**
- Emojis as icons, mismatched icon sets, redundant arrows.
- Gradient letter avatars or initials instead of real people.
- Stock smiling people, no imagery from the domain, photos that don't match the palette.
- Generic headlines, placeholder copy, AI-sounding words. Keep a banned-word list.

**Behavior and data**
- A ghost button as the primary CTA.
- Duplicated KPIs; pretty but unreadable charts.
- Generic fade-ins.
- A tour modal for onboarding.
- Missing tooltips, empty states or hover states.

## Tools for the check

- **Playwright (the baseline, always).** It needs no MCP, only `npx` and a one-time browser download, so it runs almost anywhere, CI and cloud included.
  - Keep one script per check in `design/checks/`:
    - screenshots of every screen at each breakpoint (e.g. 375, 768, 1280, 1920)
    - a click-through of every flow in the screen inventory, including the empty, error and long-content states
  - Run the whole script as one command, not step by step. Re-run it after every batch of edits, scoped to what changed.
  - **Before capturing:** set reduced motion, or pause animations and videos, and wait for fonts. Still frames of animated or shader backgrounds otherwise make the page look forever unfinished.
  - **Visual diff:** compare against the screenshots from the last snapshot. Any change on a screen the batch didn't target is a regression; fix it before review.
  - If the browser can't be installed, say so, and fall back to reading the code against `check.md`. Never claim a visual check you didn't run.
- **Chrome DevTools for agents (an upgrade, when present).** Use it for what Playwright doesn't do well: performance traces (Cloudflare web-perf needs them), the accessibility tree, and live console and network debugging.
- **Design-system linter**, when present: run it on the whole changed area as part of the check.
- **Storybook MCP**, when present: run the story tests (interaction and accessibility) and fix failures before review.
- Never report a check as done when its tool was missing. Say what was checked, and how.

## Critique rubric (from Open Design's critique skill)

Score each review on 5 dimensions, 0–10 each:

1. **Philosophy:** does it express the locked direction and the brief's intent?
2. **Visual hierarchy:** is the one thing that matters most clearly first?
3. **Detail:** spacing, type, states, alignment, the AI tells.
4. **Functionality:** flows work, states exist, accessible, responsive.
5. **Innovation:** is anything memorable, or is it a template? Score it against the primary reference and the "usual patterns" list, not against generic sites: if the page uses most of those patterns unchanged, Innovation is 6 at most.

Rules:
- **Don't grade-inflate.** An average above 8 is suspicious; recheck before reporting it.
- **Fixes come with the scores:** list what to fix, in priority order, with the smallest patch for each.
- **Let the user see the work first.** Don't present a critique of a screen in the same turn you first show it; self-critique silently before showing, or critique on request.
- **Converge, don't loop.** In the refine loop: critique → smallest useful patch → re-critique. Stop when the scores stop improving or the round limit is hit, then give a short diff summary of what changed.

## Easy-to-miss checks

- **Display type at full size.** At the widest breakpoint, look at each display headline up close: letters must not touch or crowd. Too-tight tracking at big sizes is a common miss; loosen it rather than shrinking the type.
- **Consistency across pages.** The same item must be marked the same way everywhere. For example, if the homepage marks Grove as recommended, the plans page must too; same names, prices and labels on every screen.
- **Equal-height siblings.** Cards in a row (plans, plants, features) line up at top and bottom, whatever their content length.

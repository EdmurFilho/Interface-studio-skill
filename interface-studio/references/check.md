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
- **When the user reports a bug, reproduce it before fixing it.** If the cause isn't what they described, or you can't reproduce it, say so and ask for the steps instead of claiming a fix.
- Treat speed, accessibility (alt text, keyboard navigation, WCAG contrast) and SEO as baseline. Compress assets.

### AI tells to flag

**If the user's brand kit requires one of these, it isn't a fault.** Keep it, and make the layout, imagery and idea carry the difference instead.

**Today's default looks** (each reads as AI-made, whatever the subject)
- A cream or beige background with a high-contrast serif and a terracotta or clay accent.
- Near-black with a single acid-green or orange-red accent.
- A newspaper look: hairline rules, dense columns, no radius.
- The SaaS card kit: rounded cards, soft shadows and an icon tile above each heading.
- Template labels: an all-caps, letter-spaced eyebrow above headings, 01 / 02 / 03 on things that aren't a sequence, "A · B · C" strings, an arrow after every link.

**Type and color**
- One default font everywhere.
- An indigo-to-violet gradient, or any decorative gradient.
- A different accent color on every card, or brand color flooding surfaces.
- Pure black and white everywhere.
- Harsh black shadows, heavy glows and blur.

**Layout and components**
- Exactly three identical feature cards.
- Mixed radii, nested cards, cards with both fill and stroke.
- Black borders, a coloured stripe down one side of a card, stray dividers, uneven gaps between sections.
- Sections stitched from unrelated templates.
- Everything equally big.

**Content and imagery**
- Emojis as icons, mismatched icon sets, redundant arrows.
- Gradient letter avatars or initials instead of real people.
- Stock smiling people, no imagery from the domain, photos that don't match the palette.
- Generic headlines, placeholder copy, AI-sounding words. Keep a banned-word list.

**Behavior and data**
- A ghost button as the primary CTA.
- Invented metrics, a row of big numbers, duplicated KPIs; pretty but unreadable charts.
- Generic fade-ins, numbers that count up on load.
- A tour modal for onboarding.
- Missing tooltips, empty states or hover states.

## Tools for the check

- **Playwright (the baseline, always).** It needs no MCP, only `npx` and a one-time browser download, so it runs almost anywhere, CI and cloud included.
  - Keep one script per check in `design/checks/`:
    - screenshots of every screen at each breakpoint (e.g. 375, 768, 1280, 1920)
    - a click-through of every flow in the screen inventory, including the empty, error and long-content states
  - Run the whole script as one command, not step by step. Re-run it after every batch of edits, scoped to what changed.
  - **Before capturing:** set reduced motion, or pause animations and videos, and wait for fonts. Still frames of animated or shader backgrounds otherwise make the page look forever unfinished.
  - **Then check the motion separately**, because paused screenshots hide it. Where text sits over video or animation, let it play and capture the text area at 8 or more evenly spaced moments of the loop, at phone and desktop width. Text must keep its contrast (4.5:1, or 3:1 for large text) against the worst moment. If it fails, put the text on a solid area or darken the background; don't just pick a better frame. For a looping video, also compare the last frame with the first: a visible jump is a fault. Turn reduced motion off for this check, and confirm the video is really playing (its `currentTime` advances). If it won't play in the test browser, say the check wasn't done.
  - **Options that affect each other** (product builders, filters, plan pickers, multi-step forms): change them in different orders, and go back and change an earlier one. Choices must not reset silently, and totals must match what's shown as selected.
  - **Visual diff:** compare against the screenshots from the last snapshot. Any change on a screen the batch didn't target is a regression; fix it before review.
  - If the browser can't be installed, say so, and fall back to reading the code against `check.md`. Never claim a visual check you didn't run.
- **Chrome DevTools for agents (an upgrade, when present).** Use it for what Playwright doesn't do well: performance traces (Cloudflare web-perf needs them), the accessibility tree, and live console and network debugging.
- **Design-system linter**, when present: run it on the whole changed area as part of the check.
- **Storybook MCP**, when present: run the story tests (interaction and accessibility) and fix failures before review.
- Never report a check as done when its tool was missing. Say what was checked, and how.

## Independent review

Agents reliably overrate their own work, so the builder never judges its own screens. Do this review silently, before the user sees them.

### Who reviews, and what they get

- Use a fresh subagent that didn't build the screens. Give it **only** the brief, `design/research/references.md`, the chosen direction, the screenshots (one per screen-height section, desktop and mobile, plus the previous version if there is one) and the Playwright results.
- **Never pass on the builder's reasoning**, its opinion of the result, or detector findings. They anchor the reviewer.
- No subagents? Do the review yourself from the screenshots, not the code, and tell the user: "I reviewed my own work; no independent reviewer was available."

### What the reviewer answers

Yes or no to each question, naming the element or screenshot that proves it. **An answer without evidence counts as a fail.** There are no 0–10 scores.

*Is it this brand's?*
1. **Not swappable:** cover the logo and change the name. Would the page be wrong for an unrelated brand? If it would still work, this fails.
2. **Has an idea:** can you state the page's idea in one sentence, and point to the element that carries it?
3. **Follows the direction:** is the chosen direction's signature element visible in the first screen?
4. **Breaks from the category:** are fewer than half of the "usual patterns" used unchanged? List the ones you see.

*Does it work?*

5. **Hierarchy:** on every screen, is one thing clearly first, and is it the right thing?
6. **Type:** is display type clean at full size, with no touching letters?
7. **Layout:** no clipping, overlap, uneven gaps or empty image areas, at every width?
8. **Consistency:** do names, prices, numbers and labels agree on every screen?
9. **Function:** do all flows and states in the screen inventory pass in the Playwright results, including text over moving backgrounds and options changed in a different order, where the page has them?
10. **Rules:** are the locked tokens and the brand's own rules respected?

*Does the main task come first?* (Read the main task from the brief, then look only at the first screen, desktop and phone.)

11. **In view:** is what the user needs to start the main task there without scrolling? On an app screen, also name any key list, number or status that's pushed below or hidden in a tab, and say whether empty space above could have held it.
12. **Nothing in the way:** does the main action come before optional pickers, switches and extras, and work without touching them?
13. **Plain:** can a first-time visitor say what this is and what to do from the headline, the line under it and the button alone? The button names the result ("Book a first visit"), not only the method ("Call").
14. **Problems shown early:** is anything late, blocked, overdue or impossible marked where the user first sees it, with a next step, rather than only after a click?

**Adjust for the job:**
- App and dashboard UI: for 1–4, ask whether the structure comes from this product's data and tasks. Familiar controls are fine.
- Direct mode: judge 1–4 against the user's spec or reference instead.
- Upkeep mode: skip 1–4 unless the complaint is that it looks generic, or the user asked for a new look.
- 11–14 apply in every mode. A strong idea doesn't excuse a fail here.

**When to run it:** before the user first sees a screen, after a medium or large batch, and before handoff. After a small batch (one component), the Playwright checks and visual diff are enough.

### Then compare

- **Against the primary reference:** which one is more specific to its subject, and why?
- **Against the previous version:** better, same or worse, and is the main action higher or lower on a phone? If it's close, compare again with the order swapped.

### Verdict

- **Ship:** everything passes.
- **Fix:** something in 5–14 fails. Fix 11–14 first. List fixes in priority order, with the smallest patch for each.
- **Rethink:** something in 1–4 fails. Polish can't fix a missing idea: rework the structure or signature element from the locked direction. If the direction itself is the problem, tell the user and offer to reopen it.

### Detector, after the verdict

- Run `npx -y impeccable@latest detect --json <file, folder or URL>`. It's rule-based and free: no model, no account. For a URL, run it again with `--viewport 390x844`. Exit code 2 means it found something, not that it broke.
- Fix what's real. A finding the user's brand kit requires (its own font or background colour) is accepted, not fixed; note it once in the brief.
- It misses things, including tight headline tracking. A clean result doesn't replace the review.
- If it can't run, say so and use the AI tells list above.

### Stopping

- **At most two automatic fix rounds** before the user sees the work. Rounds the user asks for don't count.
- **Keep the best version, not the last.** If a round made things worse, go back to its snapshot.
- If something still fails after two rounds, show the work and say what fails in one line.
- Let the user see the work first: report only the verdict and what's unresolved, not the whole critique. The user's own preference always beats the reviewer's.

## Easy-to-miss checks

- **Display type at full size.** At the widest breakpoint, look at each display headline up close: letters must not touch or crowd. Too-tight tracking at big sizes is a common miss; loosen it rather than shrinking the type.
- **Consistency across pages.** The same item must be marked the same way everywhere. For example, if the homepage marks one plan as recommended, the plans page must too; same names, prices and labels on every screen.
- **Equal-height siblings.** Cards in a row (plans, plants, features) line up at top and bottom, whatever their content length.

# Upkeep mode

Load this file when the user already has a UI and wants it improved, not built. It's part of the frontend design skill. The orchestrator loads only the file for the current phase.

## Entry question

If the user hasn't said what's wrong, ask one question: is the problem that something is **bad**, **missing**, or **too much**? Then route using the table below.

## Routing

| Problem | Call |
|---|---|
| Looks generic | Questions 1–4 of the review in `check.md`. If they fail, tell the user it needs a new direction, not polish, and offer to choose one (`direction.md`) |
| Looks bad, but the idea is right | The full review in `check.md`, plus impeccable audit |
| Motion is bad | improve-animations (Emil) |
| Motion is missing | find-animation-opportunities (Emil) |
| Too much motion | remove-animations (Emil) |
| Slow or janky | Cloudflare web-perf + animation-performance (Emil) |
| Breaks with real data | break-ui (Emil) |

## "You say" → "Reach for"

The refine loop uses this table too. It lives in `routing.md`, section 3.

## Choosing a new direction for an existing page

- Draw the samples from the page's own content: its hero plus one content-heavy section, with its real copy and images.
- Show the current version next to them, so the user can judge whether a change is worth it.
- Keep the current version in `design/snapshots/` until the user has approved the finished replacement.

## Rules

- **Read first.** Before changing anything, read the existing tokens, components and `DESIGN.md`. Extend the system; don't replace it.
- **Keep the main task easy.** A new look must not push the main action lower, add a step before it, or make the headline harder to understand than a plain one.
- **Snapshot.** Take one before each batch of fixes, so it can be rolled back.
- **Check.** Run the self-check from `check.md` after each batch, scoped to what changed.

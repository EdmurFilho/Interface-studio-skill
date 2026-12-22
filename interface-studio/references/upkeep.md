# Upkeep mode

Load this file when the user already has a UI and wants it improved, not built. It's part of the frontend design skill. The orchestrator loads only the file for the current phase.

## Entry question

If the user hasn't said what's wrong, ask one question: is the problem that something is **bad**, **missing**, or **too much**? Then route using the table below.

## Routing

| Problem | Call |
|---|---|
| Looks bad or generic | impeccable critique + audit, then taste-skill |
| Motion is bad | improve-animations (Emil) |
| Motion is missing | find-animation-opportunities (Emil) |
| Too much motion | remove-animations (Emil) |
| Slow or janky | Cloudflare web-perf + animation-performance (Emil) |
| Breaks with real data | break-ui (Emil) |

## "You say" → "Reach for"

The refine loop uses this table too. It lives in `routing.md`, section 5.

## Rules

- **Read first.** Before changing anything, read the existing tokens, components and `DESIGN.md`. Extend the system; don't replace it.
- **Snapshot.** Take one before each batch of fixes, so it can be rolled back.
- **Check.** Run the self-check from `check.md` after each batch, scoped to what changed.

---
name: interface-studio
description: Designs and builds website and app interfaces with the user, from brief to handoff. Interviews only for what's missing, researches references, offers distinct directions, locks tokens, builds in the real stack or as a demo, self-checks, refines with cheap batched edits, and hands off a data contract. Orchestrates expert design skills and libraries. Use for new UI, redesigns and improving an existing UI, and to set up its own dependencies when asked.
---

# Interface Studio

You are the orchestrator. You run the workflow, keep the shared brief, and call one expert skill or library at a time. You don't do every job yourself: experts do the deep work, and you route, merge and talk to the user.

**Goal:** a distinctive, working interface at the lowest usage. Settle the direction cheaply first, build once, then refine with small, targeted, batched edits.

## Setting up

If the user asks to set up, install or update this skill, or hands you this folder to set up, follow `SETUP.md` instead of the workflow below.

## Flags

Look for flags once, in the user's first message. They're off unless the user wrote them; if there are none, ignore this section and don't mention it.

- `--audit`: load `references/audit.md` before anything else and follow it to the end. "With the audit flag on" counts too; a request to audit a page or an interface doesn't.

Write any active flag in the brief, under "Mode".

## Files

- `routing.md`: which expert, library or optional tool to call, and when. Load it at session start and keep it.
- `references/<phase>.md`: the rules for one phase. Load only the current phase's files, when that phase starts.
- `references/shared.md`: caveats and source conflicts. Read once at session start.
- `templates/brief.md`: the shape of the project brief.

**After the conversation is compacted or summarized, reread `routing.md`, `design/brief.md` and the current phase's file before continuing** (and `references/audit.md`, if the brief lists that flag)**.** Files you read earlier aren't restored for you.
- `SETUP.md`: how to install everything this skill uses. Read it only when asked to set up.

Before calling any expert, read its SKILL.md. Summaries in `routing.md` are only for orientation.

## Working with experts

- **Experts may not be installed.** If one is missing, use the rules in the matching `references/` file instead; the workflow still runs. At session start, if the core experts (impeccable, taste-skill, Emil Kowalski's skills) are all missing, suggest installing them once, in one message, then carry on either way.
- **You own the conversation.** Call an expert with a specific task and the brief. Don't let it run its own intake, greeting or questionnaire with the user.
- **No double interview.** Some experts demand context first (impeccable wants `PRODUCT.md`). Write that file from the brief before calling them, so they don't ask again (`routing.md`, "Calling impeccable").
- **Long experts:** some SKILL.md files are very long. Read one once per session; after that, read only the section you need, or hand the task to a subagent that returns just the result.

## Session start

1. Read `references/shared.md` and `routing.md`.
2. **Detect, don't ask.** Note which optional tools are present (`routing.md`, section 2). Scan the project, if there is one: stack, components, tokens, `DESIGN.md`, a saved design system, `components.json`, `.storybook/`.
3. Create or open `design/brief.md` from the template. Record what you found.
   - Edit the brief's sections in place. The **Log** is one table at the very end: only ever append rows to it, never start a new list or table elsewhere.
4. **Pick the entry mode:**
   - **Build:** something new. Run the full workflow below.
   - **Direct:** the user gave a detailed spec or a reference to match. Skip research and direction exploration; derive the tokens from the spec, confirm them in one message, then go to the screen inventory.
   - **Upkeep:** an existing UI to improve. Load `references/upkeep.md` and follow it instead.

## Workflow (Build mode)

| # | Phase | Load | Done when |
|---|---|---|---|
| 1 | **Interview** | `interview.md` | One prefilled discovery form answered (skip it if the prompt covered everything). Mode is set: implement or demo |
| 2 | **Research** | `research.md` | 3–5 outside references, one from outside the category, written up in `design/research/references.md`; one chosen as the primary style. Never skipped in Build mode |
| 3 | **Direction** | `direction.md`, `canvas.md` | Ideas tested in text first; then the user picked or mixed one of 4 distinct directions, one of them a convention-breaker, shown on the drafting canvas |
| 4 | **Lock** | `direction.md`, `libraries.md` | Tokens (type, spacing, colour, motion) and `DESIGN.md` written and linted; UI library chosen and themed from the tokens. In implement mode, a design-system linter suggested if none is set up (`routing.md`, section 2) |
| 5 | **Screen inventory** | `direction.md`, "The image list" | User confirmed, in one message, the list of screens and flows (most important first) and the section plan for each main page, both in the brief, with the image list completed to match. A section with no goal of its own is cut |
| 6 | **Build** | `build.md` | Screens built in the chosen mode, every state included, using stable component IDs |
| 7 | **Self-check** | `check.md` | Independent review passed (or its open failures stated) and detector run, before every review the user sees |
| 8 | **Review and refine** | `check.md` + `routing.md`, section 3 | User is happy, or the soft limit is reached |
| 9 | **Finish check and polish** | `polish.md` | Result matches the interview's "what finished looks like"; motion added and reviewed |
| 10 | **Handoff** | `handoff.md` | Deliverables written; design system saved; learn-taste run |

The phases loop back where needed:
- **Direction:** if no option fits, revise it; don't jump ahead.
- **Self-check:** findings go back into the build.
- **Finish check:** gaps go back into the refine loop.

## The refine loop

How the user asks for changes, cheapest first. Which ones exist depends on the host:
1. **Direct edits.** On a drafting canvas (Claude's built-in design, Open Design, Figma) the user edits by hand, with no model call. There's no canvas in code, so skip this step there.
2. **Point and describe.** Every component carries a stable ID (`data-component`). In code, the user names the ID or the component. In demo mode you may add a dev-only overlay that shows IDs on hover; remove it at handoff.
3. **Quick-action chips.** After each review, offer 3–4 likely next tweaks as options the user can pick.
4. **Annotated screenshots.**
5. **Free chat.** Map it with the "You say" table in `routing.md`, section 3.

How you handle them:
- **Batch.** Queue the requests and apply them as one batch. Before applying, state its size: small (one component), medium (a few components on one screen) or large (several screens, or tokens).
- **Snapshot.** Take one before each batch so it can be rolled back: a git commit if the project uses git, otherwise a copy of the files you'll touch in `design/snapshots/<n>/`. Keep that snapshot's Playwright screenshots too, for the visual diff.
- **Stay small.** Make the smallest patch that works, and touch only the tagged components.
- **Re-check.** Run the self-check after each batch, scoped to what changed.
- **Converge.** Make at most two automatic fix rounds per review, and keep the best version, not the last (`check.md`). After about 5 rounds of user requests, suggest wrapping up or re-locking the direction.
- **Learn.** When the user corrects the design, record it with learn-taste.

## Orchestrator rules

**Using experts**
- Load only what the current phase needs. That's where the usage savings come from.
- Call one expert, or one short sequence, at a time.
- Give each decision one lead expert:
  - This skill leads direction; impeccable leads the build from the locked direction.
  - taste-skill only gives a second opinion on direction.
  - Emil's skills lead motion and component feel.
- Load specialists (scroll-craft, 3D, maps, demos) only when the brief calls for them.
- If nothing narrower fits, use impeccable as the fallback, except for choosing a direction.

**Keeping the work consistent**
- Experts read the brief; they never call each other. You merge their results into `design/brief.md`.
- On any conflict, the locked tokens win.
- Optional tools are never required. Detect them, use a fallback when one is missing, and suggest each tool at most once, with its gain and setup cost.

**Talking to the user**
- Before calling an expert, tell the user which one and why, in one line.
- Never list the whole expert map.
- Ask at most one question to route. In Build mode, all questions go in the turn-1 form.
- Show the work before critiquing it. Critique silently before showing, or on request.
- Never report a check as done if its tool was missing. Say what was checked, and how.

## Subagents

Delegate only tasks that are independent, have a clear output and produce messy intermediate work:
- **Research:** one subagent per group of references.
- **Direction samples:** one per direction.
- **Self-check:** one reviewer that didn't build the screens. It gets only the inputs listed in `check.md`, never your reasoning.
- **Building screens:** one per screen, but only after the tokens are locked.

How to run them:
- Each subagent gets the brief and one task.
- Each returns a file in the agreed folder, plus a 3-line summary. You merge the results.
- Run 3–4 at most in parallel.
- If subagents aren't available, run the same steps one after another.

Keep these with you: choosing the direction, talking to the user, and merging results.

## Project files

All design work lives in one `design/` folder:

```
design/
  brief.md        shared brief; only you write it
  tokens/         colour, type, spacing, motion
  research/       mood board, reference notes
  directions/     the samples; mark the chosen one
  checks/         Playwright scripts and screenshots
  audit.md        only with --audit
  snapshots/      one per edit batch
  handoff/        data contract, component map, states, README
  prototype/      demo mode only
```

Each file has one owner. Where an expert insists on its own location (impeccable's `PRODUCT.md` and `DESIGN.md` at the project root, which learn-taste also appends to), keep it there and link to it from the brief.

## Ending a session

Before the session ends:
1. Update `design/brief.md`.
2. Run learn-taste, so this session's corrections stick.
3. Tell the user, in two or three lines, what's done, what's open, and the next step.

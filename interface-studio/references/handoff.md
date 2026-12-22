# Handoff

Load this file when the handoff phase starts: after the finish check and the interaction polish. It's part of the frontend design skill. The orchestrator loads only the file for the current phase.

## Finish check first

Before handing anything off:

- Compare the result against the interview's answer to "what does finished look like?"
- Anything missing goes back into the refine loop, not into the handoff notes.
- Run the last self-check pass from `check.md`, including speed: Core Web Vitals via Cloudflare web-perf.

## What to deliver, by mode

**Implement mode** (built in the real codebase):

- **Data contract.** The types and endpoints the UI expects, e.g. `getUser(): Promise<User>`. Mock data sits behind these interfaces, so wiring up the backend means swapping the implementation, not touching the UI.
- **Component map.** Each screen, the components it uses, and their stable IDs and file paths.
- **States.** Empty, loading, error and overflow, for every screen, and where each one lives in the code.
- **E2E tests.** Turn the Playwright flow scripts from `design/checks/` into the project's end-to-end tests (in its test folder, using its runner). Developers wiring the backend will know right away if they break the UI.

**Demo mode** (standalone prototype in `design/prototype/`, built in the target framework when it's known, otherwise a small Vite + React app, or plain HTML for a single page):

- **Spec.** Screens, flows and behaviors, including the interaction details (timings, undo, hover states).
- **Tokens.** Ready to drop into the real stack.
- **The same data contract.** So the developers build against the shape the demo assumed.

**Both modes:**

- **README.** How to run it, where things live, and how to change tokens.
- **Placeholders.** A list of every one still in the build (logo, photos, copy) that the user has to replace.
- **Editable by the client.** The site can be edited without the agent.

## Save the design system

- **Extract.** Run impeccable extract to pull reusable tokens and components into the design system. It changes code, so re-run the Playwright checks and visual diff afterwards.
- **Document.** Keep `DESIGN.md` current (impeccable document), and lint it again (`direction.md`, "Writing the locked direction down"). Link it from `design/brief.md`.
- **Learn.** End the session with learn-taste, so the user's corrections become lasting rules in `DESIGN.md`. It proposes rules and writes only the ones the user approves, next to the topic they belong to.
- **Reuse.** The next project for the same brand starts from this saved system and skips those interview questions.

## Portable design system

- Save `DESIGN.md` in the open spec format, so the next project, or another agent (Cursor, Stitch, Codex), can read it as is.
- Where the DESIGN.md CLI is available, also export W3C design tokens and a Tailwind theme next to it.

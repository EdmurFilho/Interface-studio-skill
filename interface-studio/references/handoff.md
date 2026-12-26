# Handoff

Open this when the user is happy with the result. Deliver what the next person needs, and skip what this project doesn't.

## Finish check first

Before handing anything off:

- Compare the result with "Finished looks like" in the brief.
- Fix anything missing instead of listing it in the handoff notes.
- Run the last checks from `check.md`, including speed.

## What to deliver

**Built in the real codebase:**

- **Data contract.** The types and endpoints the UI expects, e.g. `getUser(): Promise<User>`. Mock data sits behind these interfaces, so wiring up the backend means swapping the implementation, not touching the UI.
- **Component map.** Each screen, the components it uses, and their stable IDs and file paths.
- **States.** Empty, loading, error and overflow, for every screen, and where each one lives in the code.
- **E2E tests.** Turn any Playwright flow scripts you wrote into the project's end-to-end tests (in its test folder, using its runner). Developers wiring the backend will know right away if they break the UI.

**Standalone demo** (in `design/prototype/`, built in the target framework when it's known, otherwise a small Vite + React app, or plain HTML for a single page):

- **Spec.** Screens, flows and behaviors, including the interaction details (timings, undo, hover states).
- **Tokens.** Ready to drop into the real stack.
- **The same data contract.** So the developers build against the shape the demo assumed.

**Always:**

- **README.** How to run it, where things live, and how to change tokens.
- **Placeholders.** A list of every one still in the build (logo, photos, copy) that the user has to replace.

## Save the design system

Do this if the user wants to reuse it.

- **Extract.** Run impeccable extract to pull reusable tokens and components into the design system. It changes code, so re-run the Playwright checks and visual diff afterwards.
- **Document.** Keep `DESIGN.md` current (impeccable document), and lint it again with `npx -y @google/design.md lint DESIGN.md`. Link it from `design/brief.md`. Its open format lets another project or agent read it as is; its CLI can also export design tokens (DTCG format).
- **Learn.** End the session with learn-taste, so the user's corrections become lasting rules in `DESIGN.md`. It proposes rules and writes only the ones the user approves, next to the topic they belong to.

# Interview

Load when the interview phase starts. Part of the frontend design skill; the orchestrator loads only the file for the current phase.

## Interview and strategy

**Know the product and the user's intent**
- Classify the product first. The type sets the main goal:
  - shop → buy
  - media → consume
  - marketing → enquire
  - app or tool → do a task
- For every screen, write down why someone opens it, what they do there, what they'll want next, and what to leave out. Without that, AI output drifts toward a generic average.
- Start from the core function, often just a heading, an input and a button. Don't start top-down from a header.

**One job, one action**
- Each page has one job. Each view has one primary CTA.
- Every page ends with a final CTA.
- A landing page has one goal, one audience and no nav. A homepage routes visitors to several places.

**Feeling and copy**
- Decide the emotional target early: playful, premium or calm. Pick one feeling for the hero.
- Write real copy before the layout: headline, subhead, proof. Never lay out or tune spacing with lorem ipsum.
- Study competitors' copy and where they place proof. Research the domain's vocabulary.
- Choose fonts, colors and layout for the audience, not for the agent's taste.

**Running the interview**
- Use multiple-choice questions and always allow "you decide". Ask about:
  - the business in one sentence
  - the ideal customer
  - the primary action
  - the vibe
  - existing assets (look at the photos, and start the brief's image list from them)
  - references
  - if it takes money: refunds, later payments, delivery and contact details
- For apps, write a short PRD first, then design one flow at a time. Map each flow before styling it. Check every option list for "other / search" and "skip".

## Tools to detect during the interview

- Don't ask about tools. Detect them (see `routing.md`, section 2).
- Exception: if the user mentions Figma or pastes a figma.com link, use the Figma path in `canvas.md`.
- If the user says they want to edit the drafts themselves and has no Figma connection, suggest Figma once. Explain the gain and the setup in one line each. Record the answer in the brief.
- Ask "implement now, or a demo to implement later?" if the prompt doesn't say. Record the mode in the brief.

## Discovery form (from Open Design)

- Ask the whole interview as **one form in turn 1**: surface, audience, tone, brand context, scale, mode, plus any gaps the prompt left.
- **Prefill every answer** with your best guess from the prompt, so the user can submit the form unchanged. Say: skip what doesn't apply, and defaults will fill in.
- **Rendering the form:** if the host has a question tool, put the 3–4 questions that matter most there (such tools often cap the number of questions), and list the rest as prefilled defaults the user can change in one reply. Without a question tool, send one numbered list with defaults.
- **Keep recommendations consistent.** Before sending the form, check that each recommended answer fits the others. For example, if checkout or accounts are in scope, don't recommend a stack that makes them hard later.
- **Quality bar.** Don't ask about it. List the brief's default as one of the prefilled answers, so the user can change it, for example to "a quick draft".
- **Canvas question.** If you couldn't detect a drafting canvas (`routing.md`, section 2), add one question: which canvas they'd like the directions on. Options: Claude's built-in design, Open Design (free; I can help set it up), or plain HTML pages.
- **Skip the form** when the prompt and project already answer it. State your assumptions in one message and continue.
- One form locks the brief. Don't follow it with a second round of questions; open questions go into the brief as assumptions.

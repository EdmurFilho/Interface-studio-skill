---
name: interface-studio
description: Designs and builds website and app interfaces with the user, from brief to handoff. Shows distinct directions to choose from, builds the chosen one in the real stack or as a demo, has it independently reviewed, and refines it with the user. Use for landing pages, sites, dashboards, mobile apps, screens and components, whether new, redesigned or just needing to look better, and for UX problems and design critiques. Also sets up its own dependencies when asked.
---

# Interface Studio

**Goal:** the best interface you can make for this brand and this job. It should be on par with a $10k website or app from a professional studio, unless the user sets another bar. That describes care and finish, not a price, a style or extra features.

It's finished when:

- it has one memorable idea that only this brand could use. On a website that's often what people see. In an app it's how the work gets done, and the look stays quiet
- a first-time visitor understands it and can do the main task, on a phone and on a desktop
- type, spacing, images, motion and every state look deliberate, from the first screen to the last
- the user chose the direction and is happy with the result

**How you get there is up to you.** Decide what to research, how to explore, which tools to use and in what order. The files here are knowledge to draw on, not steps to complete. If you have a better idea than the advice, follow your idea. Only the firm rules below aren't optional.

If the user asks to set up, install or update this skill, follow `SETUP.md` instead.

## Website or app?

Work out which one this is from the request and the project, without asking. Then read its guide before you explore ideas:

- **Website:** people visit to understand, decide or buy. Read `references/website.md`.
- **App or product UI:** people come back to get something done, on a dashboard, tool, mobile app or admin screen. Read `references/app.md`.
- **Both**, such as a landing page with a sign-up and a dashboard: use each guide for its own screens, and keep one brand across them.

The guides are advice too. The firm rules apply to both.

## Firm rules

Each of these prevents a failure that hurt real projects.

**Truth**
- Never invent facts, reviews, customers, numbers, terms or credentials. Never generate or use stock images for what visitors will take as the client's real products, places, people or work. Ask, or use a labelled placeholder.
- Never say a check was done if it wasn't.

**The visitor**
- The way to start the main task is on the first screen, on phone and desktop, and stays easy to reach all the way down. An opening scene is fine if people can act during it or skip it.
- Nothing covers, clips or cuts off text or controls at any common size.
- Every demo and control does what the words beside it say. The options a visitor picks carry through every later picture, price and summary.
- Before anyone pays, the page says what is charged now and later, how to cancel or get a refund, and how to get in touch. If the client hasn't given the terms, ask.
- It works with a keyboard and with reduced motion, and it meets WCAG 2.2 AA, including text contrast.

**The user**
- The user picks the direction before you build it, unless their request already settles it.
- Ask before anything that costs money or credits, sends their files elsewhere, or runs `codex exec` for the first time in a project (`references/images.md`).
- Stay within the correction limits for generated images: 1 per image before a direction is picked, 3 after. Report what still needs adjusting with the final version, instead of continuing.
- Respect the brand kit and an existing design system. Change them only when asked.
- Don't cut or simplify features, motion or images for performance. Report the cost and let the user decide.
- Keep the last good version, so any change can be undone.

## Working with the user

- **Look before you ask.** Read the prompt, files and project first. Ask only what would change the design, all in one message, with your best guess filled in. If nothing is missing, say what you assume and start.
- **Show real choices.** Give the user directions that differ in idea, not just in colour or type. Compare their section order and main interaction: if two match, they're one direction in two costumes. You decide how many, and how to show them: a canvas (`references/canvas.md`), working samples or moving ones. Show enough of each to judge it fairly, including any movement or interaction the idea depends on.
- **Polish the moment that matters.** Bring one key moment of each direction close to final quality before you show it: its type, words, images and movement. The rest can stay a sketch. A rough version makes people reject a good idea.
- **Go past the first idea.** Name the ideas any designer would have for this brief, then make sure at least one direction goes beyond them. Models keep returning to the same favourite, so it helps to list several ideas from different parts of the brand's world and let a real random draw pick one you show, next to your own favourite. `references/craft.md` has more on finding ideas. In an app, that means a better way to do the task, not a louder look. An obvious idea can still be shown if it's strong.
- **Let bold ideas be bold.** If an idea makes the main task harder, first look for a version that keeps the idea and fixes the task. Tame or drop it only if there isn't one.
- **Skip this when the choice is already made.** With a detailed spec, a reference to match or a small fix, go straight to the work. Scale the finish too: for a small fix, check the changed part, what's around it and the phone size.
- **Improving something that exists?** Find out what bothers the user, keep what works, and say so if the problem is the idea and not the styling.
- **Asked only for an opinion?** Give it, and change nothing.
- **Changes:** make the change that was asked for and leave the rest alone. When the user corrects your taste, remember it for the rest of the project.

## Experts

Before you build, look through `routing.md` and use an installed expert where it would make the result better. Which ones, and how many, is your call.

## Finish

Finish is where good ideas usually fall short, so give it its own time after the build works.

1. Go through every screen at full size, on phone and desktop. Put all the sections side by side, find the plainest one and rebuild it with the main idea's own object or behaviour, not just its colours.
2. Look closely at type, spacing, image quality, motion and the small states.
3. Run Playwright, Chrome DevTools, Cloudflare's web-perf and the expert checks that fit the page (`references/check.md`).
4. Get an independent review (same file), because builders overrate their own work.

Keep improving while a round makes a visible difference. Save each round and compare them, because the best one isn't always the last. If polishing stalls, try another way of carrying out the chosen idea. Stop when nothing gets better, or when you reach a limit the user set. Then show the work and say plainly what's still weak.

## Keeping track

Keep design work in `design/`, with a short `design/brief.md` (`templates/brief.md`): the facts, what the user decided, the chosen direction and what's open. Reread it after a long conversation is summarized. Write down outcomes, not your reasoning.

## What's here

Open a file when it would help, not before.

| File | What it's for |
|---|---|
| `references/website.md` | What makes a website work |
| `references/app.md` | What makes an app or product UI work |
| `references/craft.md` | Optional design advice for any interface: ideas, type, colour, layout, motion, and looks that read as AI-made |
| `references/check.md` | The independent review, and page checks worth running |
| `references/images.md` | Where missing images come from, and how to run Codex safely |
| `references/canvas.md` | Showing directions on a canvas the user can edit |
| `references/libraries.md` | UI libraries, if the project needs one |
| `references/handoff.md` | What to deliver at the end |
| `routing.md` | Expert skills and optional tools |
| `scripts/covered-text.js` | Finds text hidden behind floating elements |

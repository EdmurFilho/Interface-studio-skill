# Checking the work

Choose the checks that fit the job. The independent review is the one to keep.

## Independent review

Use someone who didn't build it: a fresh subagent, a separate run of the same agent, or a new chat the user opens. If none is possible, review it yourself, tell the user that, and name the parts they should look at first.

Give the reviewer the brief, the chosen direction, the working page and screenshots. Don't pass on your opinion of the result. Ask for this:

> Use the page first, on a phone and a desktop size, as someone who has never heard of the product. Take every label literally and try the likeliest first action on every control. Then answer, pointing to what you saw:
>
> 1. What is this page's idea? Would it still work with another brand's name on it?
> 2. Could you understand the offer and do the main task without help? What got in the way?
> 3. Did anything break a promise: a control that does nothing, a number that doesn't match, a choice that doesn't carry through, unclear payment or refund terms?
> 4. Which part looks least finished? Would a client who paid for the quality bar in the brief accept it?
> 5. Where did the design play it safe, and what would make it more itself?
>
> List what to fix, most important first.

Fix what's real. The user's preference beats the reviewer's.

## Page checks worth running

Use a real browser. Playwright works almost anywhere.

- **Sizes:** at least 390×844, 1280×800 and 1440×900, plus one small phone and one wide screen. Short laptop screens hide the most faults.
- **Flows:** click through every flow, including wrong input, empty and error states, and long text.
- **Covered text:** scroll a quarter screen at a time and run `scripts/covered-text.js` at each step.
- **Keyboard and reduced motion.** Let fonts load before taking screenshots. Look at moving parts while they move, not only in stills.
- **Sound and video:** play them through the page's own buttons and confirm that something really comes out. Measuring the audio on its own misses a page that mutes it.
- **After a change:** compare with the earlier screenshots, so nothing else moved.
- **Detector:** `npx -y impeccable@latest detect --json <file or URL>` is free and rule-based. Treat its findings as hints, not orders.
- **Before handoff:** speed, accessibility and image sizes.

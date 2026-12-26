# Checking the work

Choose the checks that fit the job. The independent review is the one to keep.

## Independent review

Use someone who didn't build it: a fresh subagent, a separate run of the same agent, or a new chat the user opens. If none is possible, review it yourself, tell the user that, and name the parts they should look at first.

Start the reviewer with only the working page, so the first-time test is real. Then give them the brief, the chosen direction, one or two references that set the bar and, for a redesign, the old version. Don't pass on your opinion of the result. Ask for this:

> Use the page first, on a phone and a desktop size, as someone who has never heard of the product. Take every label literally and try the likeliest first action on every control. Then answer, pointing to what you saw:
>
> 1. What is this page's idea? Would it still work with another brand's name on it?
> 2. Could you understand the offer and do the main task without help? What got in the way?
> 3. Did anything break a promise: a control that does nothing, a number that doesn't match, a choice that doesn't carry through, unclear payment or refund terms?
> 4. Which part looks least finished? Would a client who paid for the quality bar in the brief accept it?
> 5. Where did the design play it safe, and what would make it more itself?
>
> 6. Now read the brief. Is each part of the chosen direction there, partly there or missing?
>
> List what to fix, most important first.

For an app, replace questions 1 and 5 with these:

> 1. Do the two or three main tasks from start to finish, then do each again. What slowed you down the second time? Which step could disappear? What on the first screen could you hide without missing it? Is any colour, picture or theme there only for decoration, and would it tire you after a month?
> 5. Try the worst data: empty, very long, late, wrong, and many rows. What broke, and did the screen say what to do next?

AI reviewers miss real problems and report false ones, and two runs often disagree. Reproduce each fault before fixing it, and for important work ask for a second separate review. It isn't testing with real users, so don't call it that. The user's preference beats the reviewer's.

## Expert and tool checks

Run the ones that are installed and fit the page, before the last round of fixes. If one is missing, do that check yourself and say so.

| When | Use |
|---|---|
| Every finished page | Playwright, for the page checks below: screenshots at each size, every flow, covered text, keyboard |
| Every finished page | Chrome DevTools for agents, for console errors, failed requests and a performance trace |
| Every finished page | web-perf (Cloudflare), for loading speed and Core Web Vitals. It runs through Chrome DevTools; without it, use Lighthouse (`npx lighthouse <url>`) |
| Every finished page | web-design-guidelines, for interface and accessibility rules |
| It has animation | review-animations, and interrupt-ui for anything people can trigger twice (Emil Kowalski) |
| It shows changing or user-written data | break-ui (Emil Kowalski) |

They find faults; they don't replace the independent review. Fix what's real, and don't let them flatten the chosen idea.

**Speed never decides what the page has.** Fix slowness in ways the user won't notice: compress images, load things later, write better code. Don't remove or simplify a feature, effect, animation or image to get a better score. If something is still slow, keep it, tell the user what it costs and what the options are, and let them decide.

## Page checks worth running

Run these with Playwright. If it's missing, use any real browser you can control. For a native app, use the simulator or a device instead, and say what you couldn't test on real hardware.

- **Sizes:** at least 390×844, 1280×800 and 1440×900, plus one small phone and one wide screen. Short laptop screens hide the most faults.
- **Flows:** click through every flow, including wrong input, empty and error states, and long text.
- **Covered text:** run `scripts/covered-text.js` at the top, every quarter screen, at the very end, and with menus open. Trigger every toast and stop halfway through every fade. Look for clipped or overlapping text by eye.
- **Accessibility:** run axe if you can, then check by hand what it can't: focus isn't hidden under sticky bars, dragging has a click alternative, small targets are at least 24px or well spaced, and nothing is asked for twice. Rerun the flows after fixing, because these fixes can break them.
- **Keyboard and reduced motion.** Let fonts load before taking screenshots. Look at moving parts while they move, not only in stills.
- **Sound and video:** play them through the page's own buttons and confirm that something really comes out. Measuring the audio on its own misses a page that mutes it.
- **After a change:** compare with the earlier screenshots, so nothing else moved.
- **Detector:** `npx -y impeccable@latest detect --json <file or URL>` is free and rule-based. Treat its findings as hints, not orders.
- **Before handoff:** speed again on the final build, and image sizes.

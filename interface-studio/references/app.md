# Apps and product UI

For dashboards, tools, mobile apps, settings, admin and any screen people come back to. Advice, not steps. Most of it comes from a 42-video UI/UX playlist, so treat it as strong defaults and break it for a good reason.

## What good means here

People use an app again and again to get something done. It should be fast to read, hard to get wrong and pleasant on the hundredth visit.

**The idea still matters, but it lives in how the work gets done:** a view shaped by this product's data, a step that disappears, a control that fits the task exactly. A strong app idea saves the user something. Novelty in where standard controls sit costs them something.

## Keep the look quiet

People look at an app for hours, so a loud look tires them and hides what matters. Unless the brand or the user asks for more:

- Mostly neutral surfaces and text, one accent for actions, and other colours only for status. If everything is coloured, nothing stands out.
- No theme or metaphor as the interface: shifts drawn as aprons or tiles are charming once and in the way by the tenth visit. Use a familiar list, table, calendar or form where it does the job.
- Character comes from precise type, spacing, good words, one well-made detail and how smoothly the main task goes. Quiet doesn't mean generic or unfinished.
- Playful products, such as games, learning or children's apps, can be louder. Keep the working screens calm even there.

## Before drawing

- Write down who uses it, where, how often, and the two or three tasks that matter most. Design those as flows from start to finish, not as separate screens.
- Know the data: what's typical, longest, empty, late or wrong. Use realistic data in every draft.
- See how shipped apps solve the same flow (Mobbin, if connected). Take the structure and the small trust details, not the skin.
- Directions should differ in how the product works, such as a timeline, a map, a queue or a conversation. Four skins of the same dashboard aren't four directions, and neither are four themes. Show each one with its main task working.

## Structure

- One main job per screen. The most important information comes first, and page actions stay in one place.
- Frequent actions are always visible, occasional ones sit in a menu, and minor ones can wait for hover on desktop. Nothing essential depends on hover.
- Show a summary first and the detail when asked.
- Choose the container by the job: popover for light context, side panel for detail beside a list, modal only for short tasks that must block, full page for big content.
- Keep navigation short, with a clear active state. The user should always know where they are and how to get back.

## Data

- Let the data pick the form. Time wants a timeline, places want a map, fixed values become chips. A table is right for comparing many rows.
- Tables: right-align numbers, and offer search, filter, sort and bulk actions when there are enough rows to need them.
- Charts: plain types, honest axes, exact values on demand. Lead with what the data says.
- Colour marks what's active, changed or urgent. Show each number once.
- Mark problems where they're first seen, and say what to do next.

## Behaviour

- Every action gets a visible response at once. If the work takes longer than about 400 ms, show progress or update first and fix up later.
- Prefer undo and autosave to "Are you sure?" and Save buttons. Confirm only what can't be undone.
- Design every state along with the normal one: first run, empty, no results, loading, error, no permission, offline, very long text.
- Accept what people type, such as loose dates and phone formats. Keep what they entered when something fails.
- Frequent users need speed: keyboard shortcuts, a command menu or bulk actions, where the job calls for them.
- Onboarding leads to a first real result. Skip slideshow tours.
- Motion shows what changed and where it went. Keep it short on anything done often, and save the delight for finishing something.

## Phone apps

- Rethink the screen for the thumb instead of stacking the desktop version. Touch targets are at least 44px.
- Three to five main destinations in a bottom bar suit most apps. Bottom sheets keep people in context.
- Respect safe areas, the keyboard, the back gesture and each platform's habits.

## Consistency

- Set the type scale, spacing, colour roles and component states before the second screen. The same thing looks and behaves the same everywhere.
- A UI library is often right here (`references/libraries.md`). Restyle it, so the app doesn't look like the library's demo.

## Experts worth calling

The ones that help most with apps: break-ui for worst-case data, prototype for trying one component several ways, pick-ui-library, emil-design-eng for component feel, mobile-native for phone web apps, and impeccable for build quality. See `routing.md`.

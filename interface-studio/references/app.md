# Apps and product UI

For dashboards, tools, mobile apps, settings, admin and any screen people come back to. Treat this as strong defaults: follow it unless this product gives you a real reason not to. The numbers are starting points, not limits.

**Working in an existing product?** Its design system wins over this guide. Run the app, read its components, tokens and two similar screens, and reuse them before making anything new.

## What good means here

People use an app again and again to get something done. It should be fast to read, hard to get wrong and pleasant on the hundredth visit.

**The idea lives in how the work gets done:** a view shaped by this product's data, a step that disappears, a control that fits the task exactly. A strong app idea saves the user something. Moving standard controls to surprising places costs them something.

## Before drawing

- Write a short description of the product: who uses it, where, how often, and the two or three tasks that matter most.
- For each screen, note why someone opens it, what they do there, what they want next, and what to leave out.
- Map each main task as a flow before styling anything. Design one flow at a time, starting from its core (often a heading, an input and a button), not from the header and sidebar.
- List the main things the product is about, such as shifts, people and swaps, with the facts and actions that belong to each. Use the same name, summary and actions wherever one appears.
- Know the data: what's typical, longest, empty, late or wrong. Use realistic data in every draft.
- See how shipped apps solve the same flow (Mobbin, if connected). Take the structure and the small trust details, not the skin.
- Directions should differ in how the product works: what the main screen is, how a gap gets filled, how many steps it takes. Four skins or four themes of the same dashboard aren't four directions. Show each one with its main task working.

## Keep the look quiet

People look at an app for hours. A loud look tires them and hides what matters.

- **Avoid a theme or metaphor as the interface.** Shifts drawn as aprons or tiles are charming once and in the way by the tenth visit. Use a familiar list, table, calendar or form where it does the job.
- **Character comes from precision:** type, spacing, good words, one well-made detail, and how smoothly the main task goes. Quiet doesn't mean generic: give the app one signature you'd still recognise without the logo and accent, such as a control made for its task or its way of phrasing things.
- Let the sidebar and toolbar recede behind the work area, and drop a separator wherever spacing already does the job.
- Go louder only when the brand or the user asks, or the product is playful, such as a game or a children's app. Keep the working screens calm even there.

**Colour**
- Expect roughly 90% neutral surfaces, with very little left for colour. Colour only what is active, has changed or needs attention.
- Neutrals do the structure: about four background levels, one or two border tones and three text tones. Tell surfaces apart with small steps in lightness, not with coloured blocks. Avoid pure black on pure white and dark borders.
- One accent, and it means "you can act on this". Don't flood surfaces with the brand colour.
- Status colours are separate from the accent, and always come with an icon or words. Red is for what's urgent or destructive.
- Dark mode is its own palette: bigger steps between surfaces, raised surfaces lighter, dimmer text, softer colours, borders instead of shadows.

**Type and space**
- One family is usually enough. Small steps between sizes (a ratio near 1.17 from 16px, for example). Interface text rarely needs more than 24px, but a key figure or a phone title can be larger. iPhone body text is 17pt by default. Let text grow when the user enlarges it.
- Make hierarchy with weight and text tone before size. To make something stand out, first quiet what's around it.
- Space on a 4px scale. The closer the relationship, the smaller the gap. Dense is fine, cramped isn't: start generous, then tighten what belongs together.
- Line things up on strong shared edges. Grouping and an edge often replace a card. Never put cards inside cards.
- One radius for small components, one icon set with matched strokes, and soft shadows only on things that float.

## Show less

Too much information is the most common way an app fails, even when it's tidy and quiet.

- Open on what needs the person now, not on everything the app knows. An answer to accept beats data to work out: "Amadou is ill. Joana can." with one button, instead of a full schedule to search. Don't put the full table beside it by habit, even on a laptop.
- Give each screen the few facts that decide the next step. Everything else, such as full tables, totals, history and people who don't fit, is one tap away. Don't hide daily tools, alarms, fees or risks.
- When a screen feels busy, remove or move things before you restyle them. For each item, ask what would go wrong if it weren't there.
- Some jobs need the whole picture, such as planning a month or comparing many rows. If that is the main task, make it the first screen and quiet everything around it. Otherwise give it its own view.

## Structure

- One main job and one primary action per screen. The most important information comes first, and page actions stay in one place.
- Put familiar things where people expect them. Be new in how well it works, not in where the menu is.
- Main actions are always visible, occasional ones go in a menu or popover, and minor ones can wait for hover on desktop. Nothing essential depends on hover, and every unusual icon has a label or tooltip.
- Fewer choices per screen. Split long forms into steps for occasional users; people who fill them in all day may be faster on one page.
- **Sidebar:** icon and label, grouped by task and how often each is used, a clear active state, settings and help at the bottom.
- **Containers:** popover for light context, side panel for detail beside a list, modal only for short tasks that must block, full page with a way back for big content.
- **Results:** show them in place, where the change happened. Toasts are easy to miss and cover things, so never put an error or an important undo only there.

## Data

- Let the data pick the form. Values from a fixed set become chips, time wants a timeline or calendar, places want a map, and a table is right for comparing many rows.
- **Tables:** start with a name people recognise, not an ID. Keep headers in view when the table scrolls. Right-align numbers, cut long text without losing it, and offer search, filter, sort, row actions and bulk actions when there are enough rows to need them.
- **Charts:** plain types, honest axes, exact values on demand. Lead with what the data says.
- Show each number once. Don't decorate with big statistics or icons.
- Mark problems where they're first seen, and say what to do next.

## Behaviour

- Every action gets a visible response at once. Update first and correct later where it's safe. Show a loading state if the wait gets near a second, without a flash on fast ones, and real progress on long ones.
- Prefer undo, autosave and "recently deleted" to "Are you sure?" and Save buttons. Confirm only what can't be undone, such as sending to many people or moving money.
- **Forms:** never show an error while someone is still typing it for the first time. After a failed submit, put each error by its field and move focus to the first one.
- In web apps, filters, tabs and open panels survive a refresh, the Back button and a shared link.
- Design every state: hover, pressed, focus, disabled, loading, error, success, first run, empty, no results, no permission, offline, very long text. An empty screen points at the first useful action.
- Move complexity into the system: smart defaults, loose dates and phone formats accepted, entered text kept when something fails.
- Frequent users need speed: keyboard shortcuts, a command menu or bulk actions, where the job calls for them. Put the main target close to where the user is already working.
- Get small interactions right: menus that stay open while the pointer moves diagonally towards them, buttons that act on release, dragging that shows where the item will land.
- Onboarding asks a few questions, then leads to a first real result. No slideshow tours.
- Motion shows what changed and where it went. Keep it short on anything done often, and save the delight for finishing something.

## Phone apps

- Rethink the screen for the thumb instead of stacking the desktop version. A crowded sidebar can become a home screen. Touch targets are about 44px, or 48 on Android.
- Three or four main destinations in a bottom bar, five at most. Bottom sheets keep people in context.
- One job per screen, and one scroll direction per section. Hide controls the current mode doesn't need.
- Feeling native comes from response: instant pressed states, screens that follow the finger and can be interrupted, scroll position that's kept, the system's own keyboards and pickers. On the web, use `dvh` and inputs of at least 16px, so iOS doesn't zoom in.
- Respect safe areas, the keyboard, the back gesture and each platform's habits.

## AI features

- Put AI where the work already happens, not in an empty chat box.
- Before it does something that matters, show the plan. Afterwards, show what changed and offer an undo.
- Link each source beside the claim it supports, and say when confidence is low.

## Consistency

- Set the colour roles, type steps, spacing and component states before the second screen. The same thing looks and behaves the same everywhere.
- In a new project, a UI library is often right here (`references/libraries.md`). Restyle it, so the app doesn't look like the library's demo.

## Experts worth calling

break-ui for worst-case data, prototype for trying one component several ways, pick-ui-library, emil-design-eng for component feel, mobile-native for phone web apps, impeccable for build quality (its quieter and distill commands help when a screen is too busy). See `routing.md`.

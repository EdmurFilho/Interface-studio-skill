# Build

Load when the build phase starts. Part of the frontend design skill; the orchestrator loads only the file for the current phase.

Conversion figures quoted from creators are unverified claims. Contrast follows WCAG: 4.5:1 for normal text, 3:1 for large text (AA).

## Before the first screen

- Reread the Quality bar in the brief. It asks for more care in what's planned, not for more sections or effects.
- Build from the section plan in the brief: its order, goals, headlines and visuals. If something has to change, update the plan and tell the user.
- Settle who will review the work, because it can't be you: read "Who reviews, and what they get" in `check.md` and note the reviewer in the brief.
- Use only images marked approved in the image list. If one is missing, get it as `images.md` describes. If it still isn't ready, use a plainly labelled placeholder in the right shape and keep its status as placeholder, so it reaches the handoff list. Never swap in a stock photo silently.

## Components
- **Radius:** one radius for small components. Never three radii in one card.
- **Buttons:** horizontal padding ≈ 2× vertical. Define primary and secondary button styles and two link styles before building screens.
- **Icons:**
  - One library (Lucide, Phosphor, Feather) with matched stroke and size. Icons match the text's line-height (for example 24px).
  - Never use emojis as icons.
  - Tooltips or labels on anything that isn't a universal icon.
- **Touch targets:** at least 44px.

## Layout and hierarchy

**The main task comes first**
- Before styling, place what the brief lists under "Must be visible on the first screen", at about 1440×900 and 390×844. Everything else fits around it.
- Put the main action before optional pickers, switches and explanations. The page's idea may surround the action, but never stand in front of it.
- On app screens, use empty space beside or under a short panel before letting a key list drop below the first screen.
- Mark problems (late, blocked, overdue, nothing fits) in the list itself, and say what to do next. Don't make the user click to find out.

**The hero**
- Visitors judge a site in about 50 ms and leave within 3–5 seconds if they're lost. Design the hero first and make it the strongest section.
- The hero answers four questions: where am I, what do I get, why should I care, what do I do next. Use a specific headline, one CTA and a supporting visual. No eyebrow (the small label above the headline): put that information in the headline or subhead.
- One "star" visual per page, grown from the product's story. You can surround the hero text with product-related objects that thin out toward the edges, keeping clear space around the text.

**Building hierarchy**
- Hierarchy comes from size, contrast and spacing. The most common failure is flat hierarchy.
- To emphasize something, first de-emphasize its neighbors, then add weight, then size. Zoom out or squint to check.
- Color only what is active, has changed or matters. Keep defaults muted gray.

**Alignment and grouping**
- Snap content to strong edges, the way a receipt does. Compact elements touch two or more edges.
- To fill empty space, move content to create an edge rather than adding more content.
- Cards are optional; a shared edge plus grouping can replace them. Never nest cards inside cards.
- Check every section for balance, alignment, proximity, repetition and contrast.
- Identical components must look identical everywhere. No "special" pages.

**Conventions**
- Logo top-left linking home, nav on a single line at the top (visible on desktop) with an active state, cart top-right, footer at the bottom.
- Don't relocate standard UI. Be novel in look, not in where things live.

**Cognitive load**
- Group into chunks of 3–4 for benefits and 5–9 at most for menus.
- Put the most important items first and last.
- Fewer choices per screen; split long forms into steps.
- Make the key item visually unlike its neighbors.
- Spectrum of explicitness:
  - main actions are always visible
  - occasional actions go in popovers or menus
  - minor actions show on hover, with tooltips
- Progressive disclosure: summary first, detail on demand. Use "Load more" rather than infinite scroll so the footer stays reachable.

**Demos and choices**
- A demo does what the text beside it says, and its first likely action visibly changes something. If a control in a drawn screen doesn't work, don't write as if it does.
- When the visitor picks an option (colour, size, plan), every later picture, price and summary follows it. If a picture for an option is missing, get it (`images.md`) or use one that doesn't show the difference.

**Floating elements**
- A floating button or panel never sits over headings, text, data or controls, at any scroll position. Put it in an empty margin, make it a solid full-width bar with space reserved for it, or hide it where it would cover something.
- Hide a floating CTA while the same action is already on screen.

**Imagery**
- Use images from the user's domain. Every image needs a purpose.
- Color-grade images to the palette.
- Use real avatars and real, edited product screenshots, cropped so their text is readable. No stock smiling people, no initials avatars.
- Text over images: a gradient into a readable area, or a dark overlay.

**Sections**
- Give each section one job and its own background treatment, while keeping one shared design language.
- Cut feature copy hard; one video cut about 90%.

## Surfaces

### Dashboards
- **Sidebar:**
  - Profile or account card at the top.
  - Icon-plus-label links grouped by relevance, with settings and help at the bottom.
  - Clear active state, room for badges, works when collapsed.
  - Settings, billing and usage can live in a popover.
- **Main area:** the most important data first, page actions (filter, create) at the top. A 2×2 grid is a good default. Use smaller text, tighter spacing and a stricter grid than a landing page.
- **Let the data shape the UI:**
  - Values from a fixed set become chips.
  - Right-align numbers.
  - Truncate long text.
  - Time-ordered data becomes a timeline, not a table.
- **Color comes from the data:** red only for urgent items. Show each KPI once, and use micro-charts instead of decorative icons.
- **Tables:** search, filter and sort; row actions in a ⋯ menu; multi-select with bulk actions; an empty state.
- **Charts:**
  - Plain chart types with a value axis and one bar per data point.
  - No rounded bar tops that hide the value.
  - A date-range picker and a metric switcher.
  - On hover, show the value and dim the other bars.
  - Lead with the insight.
- **Containers:**
  - popover for light context
  - modal for blocking in-place tasks
  - toast for results and errors
  - full page with a breadcrumb for big content

### Mobile
- **Navigation:**
  - A bottom tab bar with 3–4 items (5 at most). The primary action is separate, for example as a floating button.
  - A crowded desktop sidebar becomes a mobile home screen.
- **Actions and overlays:**
  - Page actions sit at the top.
  - Bottom sheets keep users in context.
  - Long-press blurs the background and shows actions.
- **Layout:**
  - Each section scrolls in one direction only.
  - Build from cards, text, images and inputs.
  - One job per screen.
  - Hide chrome that a mode doesn't need.
- **Polish:**
  - Swipe-back: the page underneath starts about 35% to the left.
  - Translate layouts on purpose instead of just stacking. No hover-only interactions, and no carousels for key information.

### Pricing and billing
- 4 plans at most.
- Plan names small, monthly price large.
- Show the real discount.
- "Everything in Basic, plus…".
- Make the recommended tier visually distinct.
- Name the top tier "Enterprise".
- Billing page:
  - tabs for Billing and Usage
  - a 2-column layout with small donut charts
  - the billing email and payment method visible

### Ecommerce product page
- **Product framing:**
  - A status badge above the title.
  - A lifestyle hero image rather than a plain product shot.
  - Precise ratings and counts (4.9 stars, 221 reviews).
- **Choosing options:**
  - Variants as visible swatches or chips, not dropdowns.
  - Purchase options as side-by-side cards, with the preferred one preselected, the reassurance inside it, and a tag that says who it's for ("Best for a first plant") rather than "most popular".
  - Progressive disclosure for bundles.
- **The CTA:**
  - Outcome-oriented CTA copy.
  - Product-specific guarantees rather than generic trust badges.
  - Only real reviews and real stock levels. Never fake urgency.

### Any page that takes money
- Next to the pay button: what's charged now, what's charged later and when, delivery cost, how refunds or cancelling work, and a way to get in touch.
- The confirmation says what was bought, what was paid, what happens next and who to contact. It sounds like a purchase, not a waiting list.
- Use only the client's real terms. If one is missing, ask; until it arrives, use a labelled placeholder and put it on the handoff list.

### Landing and conversion
- **CTAs:**
  - Specific labels ("Book a demo", not "Learn more").
  - The primary CTA is the most prominent element on the page and never a ghost button.
  - The secondary CTA is visually weaker.
  - Put a CTA in the top-right of the nav.
  - Distinct conversion paths get visibly distinct buttons.
- **Proof:** high on the page and next to CTAs: logo bars, testimonials with specific numbers. Use only real figures, in context: no invented metrics, no row of big numbers, no numbers that count up on load.
- **Copy:** friendly, plain language instead of corporate jargon.
- **Small pages:** a playful, on-brand 404 page.

## States and behavior

**States**
- Every interactive element ships with every state: default, hover, pressed, focus, disabled, loading, error.
- Inputs also get a warning state.
- Design empty states:
  - First run: point at the main action.
  - No results: a message, typo suggestions and a way out.
- Overflow and long text are states too. So are the hidden UI pieces: tooltips on every icon, hover chips, comment indicators, announcements. Beginner UIs almost always lack these.

**Speed and feedback**
- Respond in under about 400 ms. Otherwise use optimistic UI, skeletons or progress.
- Every action gets a visible response:
  - a "Copied" chip
  - the button disables on click
  - the icon fills on save
  - a badge dot appears on the destination tab

**Undo instead of confirmation**
- Prefer undo to "Are you sure?": do it at once with an undo toast, or keep a 30-day "recently deleted".
- Autosave with version history instead of Save/Cancel buttons.
- Keep confirmation modals for actions that are new to the user and can't be undone, such as bulk sends or moving money.

**Input details**
- **Single vs double click:** if they conflict, wait for a possible second click (about 700 ms). Act immediately if the first click is right either way.
- **Submenus:** keep them open while the pointer moves diagonally toward them, using an invisible triangle plus speed.
- **Tooltips:** delay the first one; show the ones next to it immediately.
- **Press vs release:** action buttons fire on release, so a press can be cancelled. Menu buttons open on press.
- **Drag-to-reorder:** show where the item will land, and auto-scroll faster near the edges.

**Complexity and onboarding**
- Move unavoidable complexity into the system. For example, a calendar that also accepts typed dates, or flexible phone formats.
- Onboarding:
  - a few setup questions
  - then guide the user to a first real result
  - introduce features one tooltip at a time
- No slideshow tour modals.
- Peak-end rule: make the success moment and the end of a task feel good.

## Tools during the build

- **Baseline target.** Set it in the brief (for example "Baseline 2024"). If Modern Web Guidance is installed, use it so the code relies on modern CSS and HTML features (popover, dialog, container queries, view transitions) instead of legacy JavaScript. Use a fallback only when the target requires one.
- **shadcn.** When the project uses shadcn/ui, install components from registries (shadcn MCP or CLI) instead of writing them from memory. Re-theme anything installed to the tokens right away.
- **Linter.** If a design-system linter is present, run it after each edit and fix what it flags before moving on. Without one, grep the changed files for raw hex colors and px values that aren't tokens.
- **Storybook.** If Storybook MCP is present, reuse documented components first. Write a story for each state of every new component.
- **Figma.** If Figma with Code Connect is present, import the mapped components rather than building lookalikes.

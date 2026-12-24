# Direction and tokens

Load when the direction phase starts, and again when locking tokens. Part of the frontend design skill; the orchestrator loads only the file for the current phase.

## Direction

- Build the visual identity before the layout. Start from one mood image, pull the palette from it, then choose textures, icons and motifs.
- Choose a level of playfulness on purpose: photo, doodle, neo-brutalist or blobs. Keep every asset consistent with it.
- Diverge, then converge. Generate many variants, pick one, and vary around it while keeping what worked.
- Lock the brand kit (logo as SVG, palette, type, components) before building pages.
- Commit to a stance. Default, opinion-less UI is the clearest AI tell.
- Visual rhyming: reuse logo or hero motifs in icons, arrows, masks and callouts.

## Tokens: never use ad-hoc values

### Type
- **Scale:** body is 16px, and each step multiplies by a ratio, so `size(n) = 16 × ratio^n`.
  - Marketing pages: φ ≈ 1.618 (16 → 25.9 → 41.9 → 67.8).
  - Finer steps: √φ ≈ 1.272.
  - Dashboards and mobile: ∛φ ≈ 1.174.
- **Fluid sizing:** use `clamp(min, preferred, max)`, interpolating between a 320px and a 1920px viewport.
- **Line-height:** about 150% for body text, 110–130% for headings. Increase it for small text and long lines.
- **Letter-spacing:** start large headings at −1% to −2% and tune by eye for the font: high-contrast or optical serifs usually need less tightening than geometric sans. Letters must never touch at the largest size. Loosen small text.
- **Limits:** landing pages use 6 font sizes at most. Dashboards rarely go above 24px. Mobile body text is larger, around 17px on iOS.
- **Fonts:** 1–2 families is standard and 3 is the maximum. Pick the headline font first as the anchor, then pair it for contrast in width or style. Never pair near-duplicates. Unless the brand kit asks for them, skip the faces AI reaches for by default: Inter, Roboto, Geist, Space Grotesk, Plus Jakarta Sans, Fraunces, Instrument Serif. Readability beats personality: headings may carry character, body text should disappear. No display or handwritten fonts for small text.
- **Hierarchy within text:** use distinct weight and opacity steps, about 100% for primary text and 40–70% for secondary. Avoid ultra-thin and ultra-black weights in body text.
- AI guesses fonts badly from images. Name the matching font explicitly.

### Spacing (the three laws)
1. Every element relates to every other element. The stronger the relationship, the closer they sit.
2. Never eyeball raw pixels. Choose from a named scale (xs, sm, md, lg…) on a 4pt base, so every value can be halved.
3. Spacing grows as the relationship weakens: title → subtitle < subtitle → paragraph < paragraph → next section. Skip a step at the small end so the difference is visible.

How to apply them:
- Assign spacing in pairs, with the real copy in place. The margin goes on the larger element of the pair.
- A heading-to-paragraph gap of about 1–1.25× the heading's height still reads as connected. A heading's bottom margin is smaller than its top margin.
- Start more generous than feels right (for example 40), then tighten related items (20, then 12). Beginner UIs are almost always too tight.
- Hero: put the buttons at least 2× as far below the subtext as the heading-to-subtext gap.
- Simple default: 32px between section items. Grids are 12, 8 and 4 columns (desktop, tablet, mobile); custom landing pages may break them.
- Optical correction: equal padding looks top-heavy around text, so trim the line box (`text-box-trim`) or nudge it.

### Color (the 4 layers; 60-30-10 is only for marketing pages)
1. **Neutral foundation:**
   - Page background at 98–100% lightness. The sidebar or app frame is about 2% darker and can be tinted.
   - Product UI needs about 4 background levels, 1–2 strokes and about 3 text tones.
   - Text: headings about 11% lightness, body 15–20%, subtext 30–40%. Never use pure black or pure white everywhere.
   - Card borders sit around 85% lightness, never a thin black line.
   - Button importance follows darkness: ghost → light gray → black with white text.
2. **Functional accent:** the brand color as a 50–900 ramp. Main color at 500/600, hover at 700, links at 400/500.
   - One accent means "clickable". Don't color text that isn't a link.
   - Don't flood surfaces with the brand color; use a light tint with dark text.
3. **Semantics:** status colors and red for destructive actions, never the brand color. Pair color with an icon or text.
   - Chart series in OKLCH: fix L and C, and step the hue about 25–30° per series.
4. **Theming:** for each neutral in OKLCH, lower L by 0.03, raise C by 0.02, and set the hue to the theme color.

**Dark mode** is a separate palette:
- Double the lightness gaps between surfaces (about 2% steps in light mode become 4–6%).
- Elevated surfaces get lighter; dark mode uses no shadows.
- Dim the text, brighten the borders, move the brand color to 300/400, and desaturate chips.
- Cards use outlines in dark mode and fills in light mode.

**Shadows:** low opacity, high blur, and a gray rather than black shadow color. Popovers need stronger shadows than cards. If you notice the shadow first, it's wrong.

**Gradients:** only within one hue (lighter or darker of the same color), and often none.

**Interactive states by color:** hover slightly lighter, pressed slightly darker, disabled desaturated.

## The image list

Keep it in the brief. Start it in the interview, and complete it with the section plan. It's for the user's own photos as much as for made ones, and it never requires an image generator.

- **Look before you list.** Open every photo provided. Note what it shows, its shape, and any flaw that limits its use (too small, busy where the text goes, wrong light). A provided photo with no such flaw counts as approved.
- **Settle the key image first:** the product or hero shot. Match the others to its light, colour and details.
- **Write a one-line shot description** for every image that doesn't exist yet: subject, angle, light and background.
- **Say what's missing early,** then get it as `images.md` describes: the user's photos, a connected image tool, Codex if they agree, stock photos, then a placeholder. Or suggest a design that doesn't need it.
- **When there are several candidates,** weigh them yourself, then show the user only your pick, plus any fault they'd notice on the page. The user approves.
- No images planned? Write "none" and carry on. Don't add images just to fill the list.

## Hero asset pipeline (optional)

1. Propose 3 niche-specific concepts, lead with the distinctive one, and mark one as recommended.
2. Get a still keyframe (or first and last frames) approved before any video or code.
3. Separate a clean background plate from the layout. Code builds real text on top.
4. Animate the plate. Show the cost before each regeneration.
5. Recheck readability.

## Writing the locked direction down

- Write the locked direction as `DESIGN.md`, following Google's open DESIGN.md spec. Include the reasoning, not just the values, so any agent can follow it.
- Document every state of each component (hover, focus, disabled, loading, error, empty), not only the default.
- **Lint it** with the free DESIGN.md CLI: `npx -y @google/design.md lint DESIGN.md` (Windows: `npx -y -p @google/design.md designmd lint DESIGN.md`). Read the output, not just the exit code: contrast failures are only warnings. It checks this file, not your code.
- Export tokens with the same CLI (`export --format css-vars`, `css-tailwind` or `dtcg`) instead of hand-copying values.
- If Figma is connected, the drafts live in Figma. Read the user's edits back before locking (`canvas.md`).
- In implement mode, this is the moment to suggest a design-system linter, if one isn't already set up (`routing.md`, section 2).

## Choosing the directions

**Read the Quality bar in the brief first.** Each direction needs a memorable idea of its own to meet it.

**Ideas first, in text. Draw nothing until these steps are done:**

1. **Write 7 one-line ideas** from the audience's world and the product's own story: places, objects, habits, tools, words. "Prices are written up like a workshop job card" is an idea; "warm and minimal" is not.
2. **Cross out** the category default (`design/research/references.md`, "Usual patterns in this category") and its obvious opposite. If most sites are soft and green, stark black is just the second guess.
3. **Swap test:** would the idea still work for an unrelated brand? Cross it out, or make it specific.
4. **Same-answer test:** would you give this answer to any similar brief? Then change it.
5. **Main-task test:** does the idea help someone understand the offer or do the main task sooner? If it only decorates, or puts a step before the main action, rework it.
6. **Pick 4** and list them in the brief under "Ideas considered", with the ones you dropped. Weigh the ideas yourself; the brief records only the outcome.

**Then make them different.** Any two directions must differ on at least 3 of these 6: layout, type, colour, imagery, voice, signature element. If two are too close, replace one. The brand kit may fix some of these (often type and colour); then differ on 3 of the rest. Options that differ only in colour aren't real choices.

**The 4 directions:**
- **Three grounded directions** build on the research: the primary reference and the brand kit, each with its own idea.
- **One convention-breaker.** Take a convention from `design/research/references.md` ("Usual patterns in this category") and break it with something only this brand has: its story, product, motif or voice. Example for a bike repair service: prices as a filled-in workshop job card, instead of three pricing columns. It must still be usable and on brand; it's bold, not random. Label it clearly as the convention-breaker, and say which convention it breaks.
- **Never spend a slot on a deliberately generic option** ("the usual", "the safe one"). The grounded directions are already familiar enough.
- **Same content in every sample.** All four show the hero plus the same content-heavy section (products, pricing, the main table), with the same real copy, facts and photos. Otherwise the user picks the better headline, not the better direction. Every hero also shows what the brief lists under "Must be visible on the first screen".
  - Imagery and voice can still differ: crop, grade or frame the same photos differently, or reword the same facts. If a direction needs a photo that doesn't exist yet, say so next to it (or make one shared draft: `images.md`, "How to work").
- Present them as cards the user picks from (or mixes), with one line on what each is good for.

## Choosing the asset source for the hero

Follow the order in `images.md`. For Blender renders and any video, also:

- Get a still approved first. Animate (turntable, loop) or export GLB only after that.
- Keep the lighting and palette consistent with the locked tokens.
- Show the cost before each paid generation.

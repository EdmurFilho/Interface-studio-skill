# Design advice

Optional, and for any kind of interface. `app.md` and `website.md` add what is specific to each. These are defaults that often work, and mistakes that are easy to make. Break any of them for a good reason.

## Finding the idea

- The best ideas come from the brand's own world: its product, places, objects, habits and words. "Prices are written up like a workshop job card" is an idea. "Warm and minimal" is not.
- Two tests: would it still work for an unrelated brand? Would you give the same answer to any similar brief? If so, keep looking.
- Know what everyone in the category does, so you can choose what to keep and what to break. The exact opposite of the usual look is only the second most obvious choice.
- References help most when at least one comes from outside the category. Open them and look closely; memory tells you where to look, not what's there. Take the structure or the thinking, not the skin.
- Once an idea is chosen, turn it into three to five rules for type, image, layout and motion, plus one thing this brand would never do. They settle later choices and keep the page in one voice.
- An idea can live in layout, words, images, interaction, sound or movement. Don't settle on layout by habit.
- Carry the idea through the whole page, including the last section and the small states.

## Looks that read as AI-made

Fine when the brand asks for them, weak as a default. Avoiding one often lands you on the next, so after the first render, name the defaults you see and replace the ones nobody chose:

- cream background, high-contrast serif and a terracotta accent
- near-black with one acid accent
- fake newspaper: hairlines and dense columns
- rounded cards with soft shadows and an icon tile above each heading; exactly three identical feature cards
- small all-caps labels above headings, 01 / 02 / 03 on things that aren't a sequence, an arrow after every link; one italic accent word in a headline, monospace labels, "A · B · C" lines
- purple gradients, glows, emoji as icons, big rows of numbers
- the same fade-and-slide-up on every section
- the fonts AI reaches for first. That includes the usual replacements: check that you didn't pick yours by habit

## Type

- Choose the headline font for the brand's character, and a text font that disappears.
- Check big headlines at full size: letters shouldn't touch, and line breaks should look chosen.
- A few clearly different sizes beat many similar ones.
- Look past the usual free fonts, including independent foundries, and tell the user about any licence cost. `text-box` trims the space above and below letters, so headlines and buttons sit where the eye expects.

## Colour and space

- Give colour jobs. If one colour means "press this", don't use it for decoration.
- Closeness shows what belongs together. Uneven or accidental gaps are the quickest sign of an unfinished page.
- Pages need rhythm: change density, scale and background on purpose, so the second half is as considered as the first.
- Dark mode is its own palette, not an inversion.

## Layout and words

- One thing should clearly come first on every screen.
- Be original in the look and the idea. Be careful about moving things people expect to find in a certain place.
- Write the real words early. A headline that only fits this brand does more than an effect.
- Text inside product pictures must be readable at the size shown.

## Motion

- Decide early whether the idea needs movement, and show it moving when the user chooses.
- Motion should explain, respond or tell the story. One well-made moment beats many small effects.
- For the key moment, put timing, easing, light and scale on temporary live controls. Compare settings on screen, let the user try them, keep the best values and remove the controls.
- An effect is strongest when it acts on this brand's own images, type or product. Keep real HTML underneath for text and links.
- Simple scroll effects and page-to-page transitions now work in plain CSS in the main browsers (`animation-timeline`, `@view-transition`). Put scroll effects behind `@supports`. Libraries are for complex scenes.
- For 3D or scroll-driven work, build the hardest moment first. Plan how it loads, its phone version and what shows without WebGL. Judge it from a recording.
- Don't take scrolling away from the visitor, and give reduced-motion visitors a complete version.

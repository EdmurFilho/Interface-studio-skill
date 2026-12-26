# Getting the images

Open this when the design needs an image that nobody has yet. Keep the list of images, and where each came from, in the brief.

## What may be made

- **Never generate, or fill in with stock, what visitors will take as fact:** the client's real products, places, staff, customers, work or results. Ask for a photo; until it arrives, use a labelled placeholder.
- **Fine to make:** scenes, textures, backgrounds, objects, illustrations and concept shots that don't claim to be the real thing. For an invented brand or a demo, anything goes.
- **Editing the user's own photos** (crop, light, background) is fine if the product, person or place itself doesn't change.
- Icons, logos, diagrams and simple shapes end up as clean SVG or CSS. Generated sketches can help you explore them.

## Where images come from

Prefer them in this order, but use whichever gives the best honest image:

1. **The user's own photos and assets.** Always first.
2. **An image tool already connected:** any MCP or built-in tool in the session that makes images (Higgsfield, Canva, Figma and others; Blender for products, objects and 3D). Check the tools you really have. If it costs credits, show the cost and get a yes first.
3. **Codex, if it's installed and the user says yes** (below).
4. **Free stock photos** whose licence allows the use, such as Pexels or Unsplash. Keep each photo's link in the image list, and tell the user which images are stock.
5. **A labelled placeholder** in the right shape. Tell the user which shot is missing, with its shot description, so they can take or find it.

A design that works without the image is also a good answer. Suggest it when sources 1–3 are out and stock would look generic.

## How to work

- **Write the shot first.** Every image to be made or found has a one-line shot description in the image list: subject, angle, light, background, and where text will sit.
- **Key image first.** It usually helps to make it alone, show it, and then make the others to match its light, colour and style, giving it to the tool as a reference image where possible.
- **When to start:** usually after the direction is picked. If a direction can't be judged without a photo, draft one first.
- **A mockup as a sketch:** for an expressive website, an image tool can draw a whole first screen to explore a direction, once any cost is approved. Rebuild the text and controls in code.
- **Video and sequences:** decide the first and last frame, camera move, loop point, phone crop and still fallback before making it.
- **Judge every image, and ask for adjustments** (next section). Never put headlines, prices or interface text inside an image.
- **Save** finals in the project's own asset folder (`design/prototype/assets/` for a standalone demo), sized and compressed for the web, and update the image list. Prompts and rejected tries stay in `design/images/`.

## Judge each image, then adjust

Open every generated image yourself, at full size, before you use it or show it to the user. If you can't view images, say so and let the user judge them.

It's ready when all of these are true:

1. **It's the shot you asked for:** subject, angle, light, background, and clear space where the text goes.
2. **It matches the key image** in light, colour and style, and looks right for the brand.
3. **It has no visible faults:** wrong hands or faces, garbled text, invented logos, impossible objects, repeated or melted details.
4. **It doesn't look generic:** it wouldn't suit any other brand just as well.
5. **It works on the page:** check it in place, at its desktop and phone crops.

**If something fails, ask the tool for a specific adjustment.** Give it the image back and name the one thing to change and what must stay: "Move the light to the left and keep everything else the same", not "make it better". If the whole shot is wrong, rewrite the shot description and start again.

**Corrections have a limit,** so image-making can't loop and use up the user's limits:

| When | Corrections per image, after the first try |
|---|---|
| Before the user picks a direction | 1. It's a draft, so it only has to show the idea |
| After the user picks a direction | 3 |

- Starting the shot again or switching to another image tool counts as a correction. The count starts fresh once, when a direction is picked, and not for later review or polish rounds.
- Stop early when an image is ready or a correction didn't help. A limit the user set replaces these, and they can always ask for more.
- **At the limit,** use the best try if it has no visible faults. Otherwise use stock or a labelled placeholder, whichever is honest for that shot.
- **Report what's left.** When you show the final version, list each image that still needs work and the adjustment you'd make next, and let the user decide.

In the image list, record the number of tries and the outcome: kept, adjusted, replaced or still needs work.

Judge stock photos the same way. You can't adjust those, so pick another one.

## Codex

Codex (OpenAI's coding agent) comes with an image skill called `$imagegen`. It normally needs no API key: images count towards the user's Codex limits.

**If you are Codex,** use `$imagegen` directly and skip the rest of this section.

**1. Check, quietly.** Only when sources 1 and 2 didn't cover it. Run `codex --version`, then `codex login status`. Not installed: go to stock photos, and don't suggest installing it. Installed but signed out: say so when you ask, because the user has to run `codex login` themselves.

**2. Ask before the first run in each project.** Finding Codex isn't permission to run it. Fill this in:

> I need [number] images and no image tool is connected, but Codex is installed here. Can I run `codex exec` with its `$imagegen` skill to create them? It uses your Codex limits (images use them about 3–5 times faster than normal messages) and sends OpenAI the image descriptions[, plus these photos: …]. Each image can take up to [1 correction for drafts, 3 for finals], which also count. Images it makes may be sent back to OpenAI too, to correct them or to match the others to them.

- **Yes:** it covers that number of images, with corrections up to the limits above, and sending back the images made for this project. Ask again if you need more images or want to send any other photo or file.
- **No, or nobody is there to answer:** go to stock photos.
- Permission already given in the user's request counts as a yes, within any limit it sets.
- Record the answer in the brief, and don't ask again after a no.

**3. Run it, one image at a time.** Write the prompt to `design/images/prompts/<name>.md`:

```
$imagegen
Create one image and save it in the current folder as <name>.png.
Use only the built-in image tool. If it isn't available, stop and say so; don't use an API key or a script.
Don't change any other file.

Shot: <the shot description>
Shape: <e.g. 16:9, wide>
Style: <light, colours and mood, from the chosen direction>
Keep clear: <where the page puts text>
Avoid: text, logos, watermarks
```

Then, from the project root (bash or PowerShell):

```
cat design/images/prompts/<name>.md | codex exec -s workspace-write -C design/images
```

- **Pipe the prompt in, as shown.** Inside double quotes the shell would swallow `$imagegen`. In Windows PowerShell, keep the prompt file to plain ASCII characters.
- **To match the key image,** add `-i <full path to the image>` at the very end of the command, and say in the prompt what to copy from it.
- **To adjust an image,** attach it the same way, and make the prompt: the one change, what must stay the same, and a new file name (`<name>-v2.png`).
- **Not a git repository?** Add `--skip-git-repo-check` before `-C`.
- Never use the options that turn off Codex's sandbox or approvals.
- Allow several minutes per image.

**4. Check the result.** Success means the file exists and passes "Judge each image" above, not that Codex said so. If it isn't in `design/images/`, look in Codex's own `generated_images` folder (inside `~/.codex` by default) and copy it. If Codex reports a usage limit or has no image tool, tell the user in one line and move to the next source. Don't keep retrying.

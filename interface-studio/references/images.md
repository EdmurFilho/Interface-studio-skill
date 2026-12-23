# Getting the images

Load when the image list has an image that nobody has yet. Part of the frontend design skill; the orchestrator loads only the file for the current phase.

The list itself lives in the brief (`direction.md`, "The image list"). This file is about filling it. No images missing? Skip it.

## What may be made

- **Never generate, or fill in with stock, what visitors will take as fact:** the client's real products, places, staff, customers, work or results. Ask for a photo; until it arrives, use a labelled placeholder.
- **Fine to make:** scenes, textures, backgrounds, objects, illustrations and concept shots that don't claim to be the real thing. For an invented brand or a demo, anything goes.
- **Editing the user's own photos** (crop, light, background) is fine if the product, person or place itself doesn't change.
- Icons, logos, diagrams and simple shapes are drawn in SVG or CSS, not generated.

## Where images come from

Go down the list for each missing image and stop at the first source that works:

1. **The user's own photos and assets.** Always first.
2. **An image tool already connected:** any MCP or built-in tool in the session that makes images (Higgsfield, Canva, Figma and others; Blender for products, objects and 3D). Check the tools you really have. If it costs credits, show the cost and get a yes first.
3. **Codex, if it's installed and the user says yes** (below).
4. **Free stock photos** whose licence allows the use, such as Pexels or Unsplash. Keep each photo's link in the image list, and tell the user which images are stock.
5. **A labelled placeholder** in the right shape. Tell the user which shot is missing, with its shot description, so they can take or find it.

A design that works without the image is also a good answer. Suggest it when sources 1–3 are out and stock would look generic.

## How to work

- **Write the shot first.** Every image to be made or found has a one-line shot description in the image list: subject, angle, light, background, and where text will sit.
- **Key image first.** Make it alone and show it. Once the user approves it, make the others to match its light, colour and style, giving it to the tool as a reference image where possible.
- **When to start:** after the direction is picked. If the directions can't be judged without a photo, make one draft key image and use it in all four samples.
- **At most 3 tries per image.** Change one thing per try. After the third, use the best one if it's good enough, otherwise move to the next source.
- **Look at every result at full size** before using it: hands, text, logos, repeated details, and whether it matches the shot description. Never put headlines, prices or interface text inside an image.
- **Save** finals in the project's own asset folder (`design/prototype/assets/` in demo mode), sized and compressed for the web, and update the image list. Prompts and rejected tries stay in `design/images/`.

## Codex

Codex (OpenAI's coding agent) comes with an image skill called `$imagegen`. It normally needs no API key: images count towards the user's Codex limits.

**If you are Codex,** use `$imagegen` directly and skip the rest of this section.

**1. Check, quietly.** Only when sources 1 and 2 didn't cover it. Run `codex --version`, then `codex login status`. Not installed: go to stock photos, and don't suggest installing it. Installed but signed out: say so when you ask, because the user has to run `codex login` themselves.

**2. Ask before the first run in each project.** Finding Codex isn't permission to run it. Fill this in:

> I need [number] images and no image tool is connected, but Codex is installed here. Can I run `codex exec` with its `$imagegen` skill to create them? It uses your Codex limits (images use them about 3–5 times faster than normal messages) and sends OpenAI the image descriptions[, plus these photos: …].

- **Yes:** it covers that number of images, up to 3 tries each. Ask again if you need more images or want to send other photos.
- **No, or nobody is there to answer:** go to stock photos.
- Permission already given in the user's request counts as a yes, within any limit it sets.
- Record the answer in the brief under "Optional tools", and don't ask again after a no.

**3. Run it, one image at a time.** Write the prompt to `design/images/prompts/<name>.md`:

```
$imagegen
Create one image and save it in the current folder as <name>.png.
Use only the built-in image tool. If it isn't available, stop and say so; don't use an API key or a script.
Don't change any other file.

Shot: <the shot description>
Shape: <e.g. 16:9, wide>
Style: <light, colours and mood, from the locked direction>
Keep clear: <where the page puts text>
Avoid: text, logos, watermarks
```

Then, from the project root (bash or PowerShell):

```
cat design/images/prompts/<name>.md | codex exec -s workspace-write -C design/images
```

- **Pipe the prompt in, as shown.** Inside double quotes the shell would swallow `$imagegen`. In Windows PowerShell, keep the prompt file to plain ASCII characters.
- **To match the key image,** add `-i <full path to the image>` at the very end of the command, and say in the prompt what to copy from it.
- **Not a git repository?** Add `--skip-git-repo-check` before `-C`.
- Never use the options that turn off Codex's sandbox or approvals.
- Allow several minutes per image.

**4. Check the result.** Success means the file exists and you've looked at it, not that Codex said so. If it isn't in `design/images/`, look in Codex's own `generated_images` folder (inside `~/.codex` by default) and copy it. If Codex reports a usage limit or has no image tool, tell the user in one line and move to the next source. Don't keep retrying.

# Setting up interface-studio

Follow this file when the user asks you to set up, install or update this skill, or hands you this folder and says "set it up". It covers everything the skill can use, what's required, and how to install each piece safely.

**Default: install everything, but ask first.** Before installing anything, send one question (the question tool if you have one), then follow the answer:

> I can set up interface-studio and everything it uses. That means about 35 skills from 12 repos, Playwright's browser and Chrome DevTools for agents. How much should I install?
> - **Everything** (recommended)
> - **Core only:** the skill, the core experts and Playwright
> - **Let me pick**

If the user picks "Let me pick", show the tiers below and let them choose. Never install a tier the user didn't choose.

---

## 0. Before you start

1. **Detect the platform:** Windows, macOS or Linux, and which shell you have. On Windows, call `npx.cmd`/`npm.cmd` from PowerShell, because PowerShell's script policy can block `npx`.
2. **Check prerequisites:**
   - `node -v` (22.20 or newer; the skills CLI needs it)
   - `npm -v`
   - `git --version`

   If any is missing, tell the user what to install and stop. Don't install system software yourself.
3. **Know your own agent.** Work out which agent you are and where *you* read global skills and MCP servers from: your own global skills folder and your own MCP config. This file works for any agent that supports skills. Paths below for Claude Code (`~/.claude/skills/`, `~/.claude.json`) are examples only, not defaults. If you can't tell where your global skills live, ask the user rather than guessing.
4. **Already installed? Reinstall anyway.** The user wants everything fresh, so reinstall over existing copies. Never delete a skill or tool you didn't install.

## 1. The skill itself (required)

- If you were given this folder, copy it into **your own global skills folder** as `interface-studio/`. Overwrite an older copy only after telling the user.
- If your app installs skills another way (for example a `.skill` file saved through the Claude app), say so and skip this step.
- **Check:** `interface-studio/SKILL.md` exists in your global skills folder, and you can load it.

## 2. Skill repos

Install each one globally with the skills CLI. Run them one at a time, in a single script that logs results, because each takes 10–60 seconds.

```
npx -y skills@latest add https://github.com/<repo> -g -y -a <your-agent-id> [--skill <name> <name> ...]
```

`<your-agent-id>` is the skills CLI's id for the agent you are (for example `claude-code`, `codex`, `cursor`). Run `npx skills@latest add --help` to see the supported ids. If your agent isn't listed, leave out `-a`. The CLI then installs to the shared `~/.agents/skills/` folder; check that your agent reads that folder, or copy the installed skills into your own global skills folder.

Where a row names skills, install **only those**. The repos hold many more, and every extra skill crowds your skill list: agents shorten or drop descriptions when the list gets long, so the right expert gets harder to find. Pass several names after one `--skill`, separated by spaces.

### Core experts (tier: core)

| Repo | `--skill` | What it gives the skill |
|---|---|---|
| `pbakaus/impeccable` | `impeccable` | Leads the build; audit, DESIGN.md, the detector |
| `emilkowalski/skills` | `emil-design-eng pick-ui-library prototype break-ui learn-taste choreograph mobile-native ui-research gestures interrupt-ui fix-layout-shift review-animations improve-animations remove-animations find-animation-opportunities animation-performance animation-vocabulary` | UI library choice, worst-case data, motion, gestures, component research |
| `Leonxlnx/taste-skill` | `design-taste-frontend` | Second opinion on direction |
| `vercel-labs/agent-skills` | `web-design-guidelines` | UI review checklist |

### Motion (tier: everything)

| Repo | `--skill` | What it gives the skill |
|---|---|---|
| `Jakubantalik/transitions.dev` | `transitions-dev` | CSS micro-interactions |
| `greensock/gsap-skills` | `gsap-core gsap-timeline gsap-scrolltrigger gsap-react gsap-performance` | Timelines, ScrollTrigger |

**motion.dev AI Kit (free):** its installer needs a real terminal. Ask the user to run `npx motion-ai` (PowerShell: `npx.cmd motion-ai`) and choose your agent when it asks. Without a terminal, add its MCP server to your own MCP configuration instead: type `http`, URL `https://mcp.motion.dev`, following the config safety rules in section 4. If a `motion` skill already exists, it keeps working until then.

### Specialists (tier: everything)

| Repo | `--skill` | Notes |
|---|---|---|
| `MengTo/Skills` | `threejs webgl-3d-object 3d-orbit-inspect-demo scroll-3d-scene-tour optimize-threejs-games` | 3D and Three.js. The repo holds about 300 skills; the workflow only uses these |
| `mapbox/mapbox-agent-skills` | `mapbox-cartography` | Maps |
| `benjitaylor/skills` | `stageshow` | Product demo UI |
| `nateherkai/scroll-craft` | (none) | Scroll-driven pages. Also needs a full ffmpeg build and Chrome at use time; only tested on Windows |

### Checks and guidance (tier: everything)

| Repo | `--skill` | Notes |
|---|---|---|
| `cloudflare/skills` | `web-perf` | Needs Chrome DevTools for agents (section 4) |
| `GoogleChrome/modern-web-guidance` | `modern-web-guidance` | Modern CSS/HTML instead of legacy JS |

Impeccable's detector needs no install: the self-check runs it with `npx`. Don't install Open Design's skill repo either: some of its skills share names with the experts above and could overwrite them.

### Too many skills already?

If the user has far more skills than this list, mention it once and let them decide. Never remove any yourself. In Claude Code, `/context` shows what the list costs, and `/skills` can set unused ones to name-only, which keeps them installed.

**Check:** each repo's command exits with code 0, and the expected folders exist in your global skills folder, for example `impeccable`, `emil-design-eng`, `pick-ui-library`, `web-design-guidelines`, `web-perf`.

## 3. Playwright's browser (tier: core)

The skill's baseline check needs it.

```
npx -y playwright@latest install chromium
```

npx prints a warning box about installing Playwright locally; that's expected. **Check:** a `chromium-*` folder exists in Playwright's browser cache:
- Windows: `%LOCALAPPDATA%\ms-playwright`
- macOS: `~/Library/Caches/ms-playwright`
- Linux: `~/.cache/ms-playwright`

## 4. Chrome DevTools for agents (tier: everything)

Add it to **your own MCP configuration** as a local (stdio) server that runs `npx -y chrome-devtools-mcp@latest` (on Windows: `cmd /c npx -y chrome-devtools-mcp@latest`). Use your agent's own command for adding MCP servers if it has one; otherwise edit its config file following the safety rules below.

Examples for Claude, in order of preference:

1. **Claude Code CLI available** (`claude` on PATH): run `claude mcp add chrome-devtools -s user -- npx -y chrome-devtools-mcp@latest`.
2. **No CLI, Claude desktop app with a Code tab:** add the server to `~/.claude.json` under `mcpServers` (see the safety rules below):
   ```json
   "chrome-devtools": { "type": "stdio", "command": "npx", "args": ["-y", "chrome-devtools-mcp@latest"], "env": {} }
   ```
   On Windows, use `"command": "cmd"` and `"args": ["/c", "npx", "-y", "chrome-devtools-mcp@latest"]`.
3. **Regular desktop chats:** these only load local servers the user adds in the app. Tell the user: Settings → Desktop app → Extensions → Manage → **Local MCP servers** → add one with the command above. It isn't in the extension catalog. Recent versions don't load `claude_desktop_config.json` servers by themselves.

**Check:** after a restart or a new session, `chrome-devtools` appears among your MCP servers. If you can't see it, ask the user to confirm instead of claiming it works.

### Safety rules for config files

- **Back up first:** copy the file to `<name>.bak-before-interface-studio`.
- **Edit JSON with Node, never with PowerShell's `ConvertTo-Json`.** It rewrites the file and can change values, not just formatting. Use `JSON.parse`, add the one key, then `JSON.stringify(obj, null, 2)`, and write UTF-8 without a BOM.
- **Verify:** re-read the file and check that everything except the new key is unchanged (for example with Node's `util.isDeepStrictEqual` against the backup). If it isn't, restore the backup.
- **Microsoft Store version of the Claude app on Windows:** its files live under `%LOCALAPPDATA%\Packages\Claude_*\LocalCache\Roaming\Claude\`, not only `%APPDATA%\Claude\`. Check which file the app actually uses.

## 5. Account-based tools (never install; detect and mention)

These need the user's accounts, so don't set them up. Check which are already connected, and list the rest in the summary with one line on what each adds:

| Tool | How the user connects it | What it adds |
|---|---|---|
| Figma | Your agent's connector or MCP settings; Code Connect in Figma for component mapping | Drafting directions as editable frames |
| Mobbin | Your agent's connector or MCP settings (needs a Mobbin account) | Real app flows for research |
| Higgsfield | Connector (paid credits) | AI hero images and video |
| Codex CLI | Install it from OpenAI, then `codex login`. The skill always asks before running it | Generated images, counted towards the user's Codex limits |
| Blender MCP | Blender with its MCP add-on, connected to your agent | Custom 3D renders and GLB models |
| Open Design | Desktop app from its GitHub releases (macOS/Windows), or Docker. Then `od mcp install <agent>` (add `--print` to preview), or copy the snippet from its Settings → MCP server. Use Open Design's own `od`; macOS and Linux have an unrelated command with that name | Second-choice drafting canvas |

Don't download or run installers for these. If the user asks you to, confirm first and name the file, its source and its size.

## 6. Per-project tools (skip during setup)

shadcn MCP, Storybook MCP and design-system linters (`@shadcn/lint`, `onsystem`) are set up per project, when a project uses them. The skill suggests them when they'd help. Don't install them globally.

## 7. Verify and report

Run one final check and give the user a short summary:

- ✅ **Installed or reinstalled:** list them, with any non-zero exits shown as ❌ and the error's last line.
- ⚠️ **Needs the user:** the motion.dev installer (terminal), a restart of the agent or app, any MCP step that only the user can do in the app's settings, and any account tools they want.
- ➖ **Skipped:** tiers they didn't choose, and the per-project tools.
- **Next step:** restart your agent or app, then try the skill on a small project.

Never report a step as done if you couldn't verify it. Say what you checked.

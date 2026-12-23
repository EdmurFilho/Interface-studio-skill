# Drafting canvas

Load when the direction phase starts, or earlier if the user works in Figma. Part of the frontend design skill; the orchestrator loads only the files the current phase needs.

**Showing the directions on a canvas is the expected path, not an extra.** A canvas lets the user compare the 4 directions side by side, comment on them and edit them by hand, which is the cheapest kind of change. Whatever the canvas, the samples share the same content (`direction.md`, "Choosing the directions"). Fall back to HTML samples only after you've actually checked for a canvas, and record in the brief what you checked and what you found.

| Order | Canvas | How to check | What to do |
|---|---|---|---|
| 1 | **Claude's built-in design** (formerly the standalone Claude Design, closed December 2026) | A Design artifact type in your tools (claude.ai or the desktop app), or `/design` in Claude Code | Draft the 4 directions as Design artifacts; the user edits by hand, comments and picks |
| 2 | **Open Design** | Its MCP tools in your session, or the app installed (Windows: `%LOCALAPPDATA%\Programs\Open Design`; macOS: `/Applications/Open Design.app`) | **Connected:** draft there directly with its create-project and write-file tools; if they're missing or refuse, ask the user to draft in the app. Don't use its start-run tool: it starts a second agent. Give components `data-od-id` as well as `data-component`, so its comments can target them. **Installed but not connected:** offer to connect it (`od mcp install <agent>`, or the app's MCP settings), or ask the user to open the app so you can draft there and read the result back from its project files. **Not installed:** suggest it once, as the default canvas: it's free and open source (Apache-2.0), needs the desktop app (macOS/Windows) or Docker, plus a coding-agent CLI or an API key |
| — | **Figma** | Figma tools in your session, a figma.com link, or the user mentions Figma | Its own path, see below |
| 3 | **HTML samples** | Only when there's no canvas, and the user declined or can't use Open Design | One HTML file per direction in `design/directions/`, plus an `index.html` that shows all four side by side, each linking to its full-size page. Screenshot it: all four must fit together at 1280px wide, with none cut off. On the full-size pages, add a small 1–4 switcher in a corner that keeps the scroll position (pass it in the link, e.g. `2.html?y=1500`). It's for choosing only: never carry it into the build |

**`od` on PATH proves nothing:** macOS and Linux ship an unrelated `od` command.

**Claude's built-in design has no version history.** Copy the artifact before each batch of edits.

**When you can't see the user's apps.** If you're in a sandbox, VM or container and can't look for installed apps, don't conclude that there's no canvas. Ask the user in the discovery form: "Do you have Claude's built-in design or Open Design available?"

**Figma path** (detected, or the user accepts the suggestion):
1. **Pull in what exists.** Read the user's frames, components and variables first; treat them as the first direction input.
2. **Draft in Figma.** Push the direction samples as editable frames; the user tweaks type, colour and layout by hand, with no model call.
3. **Lock from Figma.** Read the edited direction back and lock the tokens from it.
4. **Map components.** If Code Connect is set up, Figma components map to real code components, so the build reuses them.

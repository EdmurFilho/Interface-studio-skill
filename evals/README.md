# Comparing two versions of the skill

Use this to find out whether a change helped, instead of guessing from one run. It isn't part of the skill and is never loaded by it.

| Brief | Tests |
|---|---|
| `briefs/1-landing.md` | A new page from nothing: ideas, directions, a full build. The brand deliberately has no cream, serif or clay, so the default AI look can't hide behind the brand kit |
| `briefs/2-dashboard.md` | A detailed spec: app UI, states, real tasks |
| `briefs/3-redesign.md` | Improving an existing page, starting from `fixtures/weak-page/` |

Brief 1 supplies only facts and brand rules, no photos, so the skill has to get its own images. It gives permission to run `codex exec` for up to 5 images, which counts towards your Codex limits; delete that sentence if you don't want it. Results from before this change aren't comparable.

Every brief already contains the answers the agent would ask for, so runs can finish without you.

## 1. Prepare

1. Get the two versions: `git worktree add ../skill-old main` for the old one, and your branch for the new one.
2. For each run, make a new empty folder. For brief 3, copy `fixtures/weak-page/index.html` into it.
3. Install the core experts **into that folder**, using the commands in `SETUP.md` without `-g`. Prepare one folder and copy it, so both sides get identical experts.
4. Copy one version's `interface-studio` folder into the folder where your agent reads project skills (Claude Code: `.claude/skills/`).
5. Make sure the agent can't see another copy. A global copy can win over the project's.

**Only the skill version may change.** Keep the agent, model, effort, experts and tools the same, including which image tools are connected and whether Codex is signed in.

## 2. Run

Start a new session in the folder and paste the whole brief. With Claude Code you can run it unattended (bash):

```bash
claude -p "$(cat /path/to/evals/briefs/1-landing.md)" \
  --setting-sources project --strict-mcp-config \
  --model <exact-model-id> --max-budget-usd <limit> \
  --permission-mode acceptEdits --allowedTools "Bash(npx *)" "Bash(node *)" "Bash(mkdir *)" "Bash(codex *)" "Bash(curl *)" WebSearch WebFetch \
  --output-format json > run.json
```

`--setting-sources project` leaves out your global skills, and `run.json` ends up with `total_cost_usd`, `num_turns` and `duration_ms`. Check the first run used the right copy by asking the agent for the path of the skill it loaded. `--strict-mcp-config` also leaves out Chrome DevTools, so to test the full final check add it with `--mcp-config`. Do one pilot run first: its cost times the number of runs is your budget.

## 3. Record

Add one line per run to `results.csv`:

- cost, turns and minutes
- detector findings: `npx -y impeccable@latest detect --json <page>`, counting only what the brief's brand doesn't require
- checks it skipped (`checks_skipped` in the file), and whether it claimed one it didn't run

## 4. Compare blind

```bash
node compare.mjs landing-1 /path/to/old/design/prototype/index.html /path/to/new/design/prototype/index.html
```

It screenshots both pages, puts them left and right at random, and writes a page to `out/landing-1/`.

1. **You pick first**, without opening the run folders or `key.json`.
2. Then, if you like, ask a different model with the same images and the three questions on the page. Ask twice, swapping left and right. If its answer flips, count it as a tie. When it disagrees with you, your pick counts.
3. Reveal: `node compare.mjs --reveal landing-1`

## 5. Decide

- **Smoke test:** one pair per brief, 6 runs. It catches breakage and big differences, not small ones.
- **Decision:** three pairs per brief, 18 runs. Winning at least 8 of 9 is unlikely to be luck (p ≈ 0.04, two-sided). Below that, treat it as undecided.
- A version that ties on quality but costs clearly less is also a win.
- **Check the kit itself once:** compare a version with itself. If you strongly prefer one side, single pairs are too noisy to trust.

To test only the direction phase, which is much cheaper, add this to brief 1: "Stop after making the directions, before the full build."

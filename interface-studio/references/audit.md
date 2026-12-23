# Audit

Load only when the user's first message turned on `--audit` (`SKILL.md`, "Flags"). Part of the frontend design skill; the orchestrator loads only the file for the current phase.

The audit records what you consulted, why, and what it changed, so the user can see which rules shape the result. It never changes the workflow: do the same work, in the same order, with the same checks.

## Where and how

- Write it to `design/audit.md`, and create it before you read anything else. If one exists, add a new heading with the date and task below the old one.
- **It's a live log.** Add the entry right after you load a source or make a decision with it, before the next step. Don't save entries up for the end of a phase.
- **Entries are final.** Never edit, reorder or delete one, even if it turns out wrong. Correct it with a new entry whose Why starts with "Corrects 12:", and mark anything you forgot with "Added late:".
- Add lines at the end of the file only. Don't rewrite the file to add one.
- When you load several files at once, log all of them, including those for later phases ("Loaded early"). Add another entry when you use one.
- One line per entry. Say what happened, not what should have happened.

## What to record

| # | Phase | Source | Why | Result | What it changed |
|---|---|---|---|---|---|
| 1 | Direction | `direction.md`, "Choosing the directions", step 5 | Testing the ideas | Used | Dropped the shadow-board idea: it put a step before the booking button |
| 2 | Build | impeccable, `reference/layout.md` | Two panels competed | Read, not used | Nothing; the brief already fixed the order |
| 3 | Self-check | break-ui | The skill asks for it on new components | Skipped | Long names not tested |
| 4 | Self-check | break-ui | Corrects 3: there was time after all | Used | Long boat names now wrap |

- **Source:** every file of this skill you load, and every expert, library, tool, website or reference you use. Name the file and the section or rule, not just the skill.
- **Result:** Used, Read not used, Loaded early, Skipped or Not available. A step this skill asks for that you didn't do is always an entry.
- **What it changed:** the visible decision, with the component or screen. Write "Nothing" when that's true. When two sources disagreed, name both and say which won.
- Group tiny reads from the same file in one entry. Don't log ordinary commands or every edit.
- No passwords, keys or personal data.

## At the end

Add a short summary under the table:

1. **What shaped the result most:** up to 5 rules or sources, with entry numbers.
2. **Loaded but changed nothing.**
3. **Skipped or not available,** and what that leaves unchecked.
4. **Your own calls:** important decisions no source asked for.

Link the file in the handoff message in one line. Don't give it to the independent reviewer: it holds your reasoning (`check.md`).

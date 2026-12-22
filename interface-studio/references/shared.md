# Shared notes

Load when a session starts (read once). Part of the frontend design skill; the orchestrator loads only the file for the current phase.

## Before relying on these rules

- All rules come from transcripts of a 42-video UI/UX playlist, some read through summaries.
- Conversion figures quoted from creators are unverified claims. Contrast follows WCAG: 4.5:1 for normal text, 3:1 for large text (AA).
- A rule from a single video is a strong default, not law.

## Where sources disagree, and the resolution

- **"More is more" vs "premium is restraint":** keep the structure restrained and put the richness in the one star visual, the motion motifs and the details.
- **60-30-10 vs role tokens:** 60-30-10 is a quick check for marketing pages. Product UI uses the 4-layer system (Vercel is about 90/8/2).
- **Font count:** 1–2 is the default; 3 is the hard maximum.
- **Gradients:** a subtle, single-hue, brand-derived gradient is fine. Default purple is a tell.

## Workflow techniques for the orchestrator

**Setup**
- Keep a short project rules file: a brand-assets folder, a screenshot loop, and "preview locally, never push until told".
- Make stack decisions up front.

**Building**
- Build in layers: skeleton → sections → design pass. Scope every edit tightly ("replace only the hero").
- After dropping in an outside component, re-unify it with the tokens.
- Use the strongest model for the first build and a cheaper one for small edits.
- Size the design system to the team, and break its rules only on purpose.

**Handoff**
- Hand off a site the client can edit themselves.

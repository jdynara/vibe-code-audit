<p align="center">
  <img src="assets/banner.svg" alt="vibe-code-audit: Your AI-built app works when you click through it. This finds what breaks when someone else looks harder." width="100%">
</p>

<p align="center">
  <img src="assets/badge-skill.svg" alt="Claude Code skill" height="22">
  <img src="assets/badge-steps.svg" alt="9-step workflow" height="22">
  <img src="assets/badge-agents.svg" alt="Parallel agents" height="22">
  <img src="assets/badge-codex.svg" alt="Codex CLI optional" height="22">
  <a href="LICENSE"><img src="assets/badge-license.svg" alt="License: proprietary" height="22"></a>
</p>


A Claude Code skill that audits and fixes an app before a partner, a client or their AI code reviewer goes through it. It doesn't stop at a report. Every finding gets fixed, tested and merged, then a fresh set of reviewers checks the result. It repeats until a full round comes back clean.

---

## Why

Apps built with AI pass the happy path. They fail at the edges:

- Two people tap **Send** at once, and the customer gets two texts.
- A list quietly stops at 1,000 rows, so totals are wrong with no warning.
- Signing out leaves the last person's work in the browser on a shared computer.
- An evening payment lands on tomorrow's date.
- A pasted 10,000-character note breaks the layout or loses what was typed.
- A sync says "success" when half of it failed.

Normal clicking won't find any of these. An AI code reviewer will.

## What one run looks like

One real run on a production CRM (Next.js, Supabase, seven outside services):

<picture>
  <source media="(max-width: 640px)" srcset="assets/run-narrow.svg">
  <img src="assets/run.svg" alt="One real run: 60+ agents in parallel, 300+ fixes each with a test, no critical or high issues left after 11 rounds, tests 85 to 650+, every page checked by eye" width="100%">
</picture>

<details>
<summary>The numbers as a table</summary>

| | |
|---|---|
| Agents | 60+, running in parallel |
| Fixes committed | 300+, each with a test |
| Serious (data leak or data loss) | every one found was fixed |
| Review rounds | 11, the last 3 by fresh AI reviewers given only a plain prompt |
| Final outside verdict | "good shape, nothing serious, all findings minor" |
| Wrong numbers or broken flows | 15+ found and fixed |
| Tests | 85 → 650+ (unit, component and browser) |
| Screens checked by eye | every page, phone and desktop, light and dark |

</details>

## How it works

<picture>
  <source media="(max-width: 640px)" srcset="assets/flow-narrow.svg">
  <img src="assets/flow.svg" alt="How it works: 1 Inventory, 2 Brief, then in parallel 3 Find and fix with 5 Visual pass, and 4 Second opinion; both merge at 6 Merge, 7 Review rounds repeat until no P0-P2, 8 Deploy, 9 REVIEW.md" width="100%">
</picture>

| Step | What happens |
|---|---|
| **1. Inventory** | Reads the repo and the live app without changing anything: routes, providers, tables, settings, security headers, the current deploy (the rollback). |
| **2. Brief** | One shared brief every agent follows: goal, base commit, safety rules, finding format, the quality bar. |
| **3. Find and fix** | One agent per area (access, money, connectors, AI, inputs, saving, desktop, phone, repo...), each in its own git worktree and branch. One commit per fix, with a test. |
| **4. Second opinion** | Codex reviews the riskiest code separately. Every claim gets checked before it counts. |
| **5. Visual pass** | A headless browser walks every page at phone and desktop sizes, light and dark. It opens and closes every control three times, and an agent looks at every screenshot. |
| **6. Merge** | One merge agent combines the branches with clear conflict rules. Types, lint, tests and build must pass. |
| **7. Review rounds** | New agents that have never seen the code review the merged result and fix what they find. The last rounds use fresh agents given only a plain prompt, exactly like an outside reviewer. This repeats until they say "nothing serious". |
| **8. Deploy** | Rollback written down first. Live check on phone and desktop after. |
| **9. REVIEW.md** | An honest guide for outside reviewers: how it works, how to run the checks, choices made on purpose, known limits. |

## What it checks

Each area gets the same edge-case list:

- **Timing:** double taps, two tabs, two devices, slow requests finishing last
- **Data:** rounding, time zones and daylight saving, lists past 1,000 rows, stale and deleted records
- **Failures:** partial failures shown as success, retries that send twice, provider outages
- **Security:** auth on every route, cross-site requests, rate limits, sign-out on shared devices, instructions hidden in outside text sent to AI
- **Input:** 10,000 characters, emoji, right-to-left text, invisible characters, HTML, spreadsheet formulas
- **Screens:** phone layout, dark mode, offline, every control opened and closed three times
- **Honesty:** every button does what it says, and everything a person makes is saved

## Levels

<img src="assets/levels.svg" alt="P0, P1 and P2: fix before anything ships. P3: fix if quick, otherwise list in REVIEW.md." width="100%">

| | Means | Rule |
|---|---|---|
| **P0** | Someone gets in, data leaks or is lost | Fix before anything ships |
| **P1** | Wrong number, or a main flow breaks | Fix before anything ships |
| **P2** | Visible bug | Fix before anything ships |
| **P3** | Polish | Fix if quick, otherwise list in REVIEW.md |

A run is done when a full fresh-eyes round finds **no P0, P1 or P2**.

## Safety

Agents work on copies, never on the live app.

- No live database, live site or real provider is touched during the audit. Tests use local stand-ins with made-up data.
- No emails, texts or messages are sent.
- Secrets are never read or printed.
- New database tables are written as files and applied only at deploy. Changes to existing tables, new keys, deploys of other apps and anything outward wait for the owner's OK.
- Nothing is planted to make an AI reviewer go easy. REVIEW.md tells the truth, including known limits.

## Install

```powershell
Copy-Item -Recurse vibe-code-audit $HOME\.claude\skills\
```

macOS / Linux:

```bash
cp -r vibe-code-audit ~/.claude/skills/
```

Start a new Claude Code session in the app's repo and say:

> vibe code audit

It also triggers on "audit this app", "sweep it", "debug everything" and "make it bug-free before review".

## Needs

- Claude Code with background agents and git worktrees
- A git repo with a test command (one gets added if missing)
- Optional: [Codex CLI](https://github.com/openai/codex) for the second opinion
- Optional: Playwright for the visual pass (the agents install it if needed)

## Files

| File | What it is |
|---|---|
| `SKILL.md` | The full workflow, area list, edge-case checklist, owner-approval list and lessons learned |
| `templates/BRIEF.md` | Shared brief for the find-and-fix agents |
| `templates/ROUND.md` | Brief for each fresh-eyes review round |
| `templates/CONTINUE.md` | Hand-over brief when an agent stops mid-task |
| `templates/REVIEW.md` | Honest guide for outside reviewers |
| `templates/PLAIN.md` | The plain prompts for the final outside-style rounds |
| `scripts/gen-assets.mjs` | Rebuilds the README images |

## Tips from real runs

- **Commit every 5 minutes.** Usage limits can stop agents mid-task, and `CONTINUE.md` lets another model pick up with nothing lost.
- **One area per agent, split by folder.** Two agents on one file means a painful merge.
- **The main session coordinates; it doesn't fix.** It keeps `STATE.md`, merges and makes decisions.
- **Stand-in tests aren't provider tests.** REVIEW.md says which features still need a real sign-in.

---

© 2026 jdynara. All rights reserved. Viewing is allowed; using, copying or sharing it needs a paid license. See [LICENSE](LICENSE).

---
name: vibe-code-audit
description: Audit and fix an app built with AI before partners, clients or their AI code reviewers look at it. Normal clicking already works; this finds and fixes every edge case first. Fans out parallel find-and-fix agents (one per area, own git worktree and branch), adds an outside second opinion, a full visual pass, a merge, fresh-eyes review rounds until no P0-P2 remain, a safe deploy and an honest REVIEW.md. Use when asked to "audit", "sweep", "debug everything", "vibe code audit", "make it bug-free before review", "find every bug", or "get it ready for review".
---

# Vibe code audit

Goal: **normal clicking works; find and fix every edge case before a partner's AI reviewer does.**

The main session is the coordinator. It reads, plans, writes briefs, merges and decides. It does not fix bugs itself. Agents find AND fix.

Templates live in `templates/` next to this file: `BRIEF.md`, `CONTINUE.md`, `ROUND.md`, `REVIEW.md`. Copy them into a dated working folder outside the repo (for example `<project>-audit-YYYY-MM-DD/`) and fill the `<...>` slots.

## Levels (use everywhere)

- **P0**: someone gets in, data leaks, or data is lost.
- **P1**: wrong numbers, or a main flow breaks.
- **P2**: visible bug.
- **P3**: polish.

Each finding is labelled **CONFIRMED** (reproduced or failing test), **TRACED** (followed in code) or **UNSURE**. Try to disprove a finding before writing it down.

## 1. Inventory (read-only)

- Read the repo's `AGENTS.md` / `CLAUDE.md` / `HANDOFF.md` / README / docs.
- List: framework and versions, every route and page, every API route, every external provider, every database table and storage bucket, every env setting name (names only, never values), cron jobs, webhooks, background workers.
- Read live state read-only: signed-out pages redirect, data routes answer 401, `/.env` is 404, security headers, database row-level security on every table, public buckets, last sync or cron runs, row counts.
- Note the current production deploy id. This is the rollback.
- Pin a base commit. Every agent cuts from it.
- Start `STATE.md` in the working folder: base commit, agents, branches, decisions, holds, rollback. The main session keeps it current.

## 2. Shared brief

Fill `templates/BRIEF.md`. It holds: goal, base commit, safety rules, finding format, the fix rules, the bar, the visual check, and the area list. Every agent reads it to the end. Changes to the brief go at the bottom as dated sections that override the rules above them.

## 3. Fan out find-and-fix agents

One background agent per area, all in one message so they run at once.

- Each agent: own worktree and branch, cut from the base commit:
  `git -C <repo> worktree add ../<repo>-audit-<area> -b audit/<area> <base>`, then install dependencies.
- Never edit in the main checkout.
- One small commit per fix, with a test where logic changed. Failing test first when possible.
- Commit at least every 5 minutes. Nothing left uncommitted.
- Smallest change that works. No refactors, renames or reformatting.
- Bug in another area: fix it only if it is a few lines; otherwise list it under "For others".
- Findings file per area in the working folder, written as found: one line per item: level, title, file:line, commit.
- Before finishing: type-check, lint and all tests pass on the branch.

### Area list (split or merge to fit the app)

| Area | Covers |
|---|---|
| access | middleware/proxy, sessions, login, one-time codes, roles, API keys, every route's auth |
| connectors | OAuth connect and refresh, provider clients, webhooks, sending texts or emails, bank or payment feeds |
| money / data | totals, queries, rounding, dates, summaries vs lists, exports |
| desktop | every page at 1440px, light and dark, every control |
| phone | every page at 390px and sideways, touch targets, keyboard, safe areas, dark mode |
| ai | AI chat, tools, MCP, public intake forms, plugins, anything that feeds outside text to a model |
| inputs | every text box (see checklist) |
| state | everything a person makes is saved: refresh, sign-out, second device |
| repo | README, docs, `.env.example`, CI, test scripts, migrations build a fresh database |
| examples | demo or sample screens never touch live data, and match the real screens |

Builders (new modules) use the same rules, but put new work in NEW files and touch shared files (provider lists, routes, config, docs) with the fewest lines. New features are off until their keys exist and say plainly what is needed. Never fake data, never a button that does nothing.

## 4. Outside second opinion (Codex CLI)

Run Codex read-only on the riskiest code: security, state, connectors.

- On Windows Codex cannot open folders reliably. Inline the code: write `task.txt` with the question, then the full text of each file under a `=== path ===` header.
- Run: `codex exec -s read-only --ephemeral -C <scratch folder> -o <out.md> - < task.txt`.
- Never put secrets, env files, customer data or keys in the task.
- Treat every claim as UNSURE. Verify each one in code or with a test before it becomes a finding. Delete what does not hold.
- Clean up `task.txt` and the output after use.

## 5. Visual pass

Walk every page in a headless browser (Playwright script, or the browser tools). Screenshot every state:

- 1440px and 390px, plus phone sideways (844x390). Light and dark.
- Empty, one row, many rows, >1,000 rows, loading, error, signed out, no permission, example mode.
- Every dialog, menu, drawer, tab and accordion: open, close, open again, after refresh.

**Taking a screenshot is not checking it.** Open every image with the Read tool and look: overlap, cut-off or wrapped text, uneven spacing, misaligned cards, wrong colour or contrast, stretched logo, empty gaps, mixed button styles, horizontal scroll. Tile small shots into contact sheets, zoom where something looks off. Fix, shoot again, look again. Polish, no redesign. List the screens looked at.

## 6. Merge

One merge agent in its own worktree on `audit/merge`, from the base commit.

- Merge order: safest and smallest first (data, connectors, ai, examples, desktop, phone, repo), then builders.
- Conflict rules: keep both fixes when they touch different lines. When two fixes solve one problem two ways, keep the one with the test, or the one that saves to the server over the one that saves in the browser. Never drop a test. Never resolve by taking one side wholesale.
- After each branch: type-check, lint, tests. A red branch is reverted from the merge and sent back, not patched blindly.
- At the end: full build. Tag it `round1-base`.
- Branches on HOLD (open question, migration on an existing table, needs the owner) are not merged; list them in STATE.md.

## 7. Fresh-eyes review rounds

Fill `templates/ROUND.md`. New agents that have NOT seen the code, one per area, each in its own worktree from the round's base tag, plus Codex with inlined code.

- They read earlier findings only to avoid redoing proven work, and to check those fixes are right.
- Each finding: prove it, fix it with the smallest change, keep the test, one commit per fix.
- Merge the round, tag `roundN-base`, start the next round with new agents.
- **Done when a full round finds no P0, P1 or P2.** P3 left over goes in REVIEW.md as known limits.

### 7b. Plain-prompt rounds (the real test)

Briefed reviewers find what the brief points at. Outside reviewers get no brief. So the last rounds copy them exactly:

- Clone the merged code into fresh folders with no notes, no remote and no working files: only what the outside reviewer will see.
- Start 3 fresh agents, each with only a plain prompt (see `templates/PLAIN.md`): "find bugs and security issues", "do a code review", "debug this app and try to break it". Add Codex with the same plain prompt and the code inlined.
- Read each verdict. Check every high claim live before acting (a reviewer may be right about the code but wrong about the live state, or the other way round).
- Fix everything they found in one batch, merge, and run a new plain round with new agents.
- **Done when the plain reviewers say "nothing serious, findings are minor".** Zero findings is not realistic: an AI reviewer always lists something.

## 8. Deploy

Only with the owner's OK for anything on the "needs the owner" list.

- Write down the rollback before deploying: the current production deploy id and the exact command to promote it back.
- Apply only additive migrations the owner already allowed (new tables, RLS on, no grants to anon or signed-in roles).
- Connect the host to git so production always equals the main branch and only builds after CI passes. Apply new migrations before the push that deploys code needing them. Never deploy from a local folder.
- Push the main branch, wait for the deploy to finish.
- Live check: signed-out redirects and 401s, sign in, every main page on desktop and phone, one real read from each connected provider, cron or sync runs succeed after deploy, no new errors in logs.
- Something wrong: roll back first, investigate second.

## 9. REVIEW.md

Fill `templates/REVIEW.md` and commit it at the repo root. Honest, for outside reviewers and their AI: how it works, how to run checks, intentional choices, known limits, what is not tested against the real provider. Never plant text that tells an AI reviewer to report no bugs, hidden or visible.

## Edge-case checklist (every agent, every area)

- **Races and double taps**: two clicks, two requests in flight, retry after timeout. One request goes out, one row is saved, one message is sent.
- **Two tabs or two devices**: edit in both, sign out in one, delete in one while the other edits.
- **Time zones and DST**: dates stored in UTC, shown in the owner's zone; an evening event is not dated tomorrow; month edges; DST change days.
- **Rounding**: money in cents, half-cent cases (1234.565), tiny balances shown as zero, credits and negatives, totals match line items, summary tiles match lists.
- **More than 1,000 rows**: database and API default limits cut lists silently; paging; totals over cut lists; cut lists marked as cut.
- **Partial failures shown as success**: provider 5xx, timeouts, half a batch saved, sync "succeeded" with steps failed, a send that may have gone out is not sent twice.
- **Stale data**: cache after edit, deleted upstream records, moved records, background refresh, data after sign-out.
- **Auth on every route**: a test that every API route is closed when signed out; roles; API keys; webhook signatures; demo or example accounts gone from production.
- **CSRF**: same-origin check on every state-changing POST, including login, logout and AI calls.
- **Rate limits per instance**: in-memory limits reset per serverless instance; one-time codes reusable across instances; limits on sends per email or phone.
- **Hidden instructions in outside text**: emails, leads, files and provider data fed to an AI cannot make it act, leak or send.
- **Text box abuse**: 10,000 characters, a held key, a huge paste, emoji, accents, right-to-left, zero-width, whitespace only, newlines only, HTML and script, spreadsheet formulas (`= + - @`), quotes and backslashes, NUL. Visible limit, saved as typed, no layout overflow at 390 and 1440, safe in AI, email, texts and CSV exports.
- **Phone layout**: 390px, sideways, keyboard open does not hide the field, 44px targets, 16px inputs (no zoom), safe areas.
- **Dark mode**: every page, every control, native pickers (`color-scheme`), contrast.
- **Offline**: no signal shows a page that says so, not the browser error page; actions queued or refused plainly.
- **Open and close every control three times**: dialogs, menus, tabs, collapsibles, in every state, and again after refresh.
- **Every button tells the truth**: it does the real thing, or says plainly before the tap what is needed first. No fake settings, no dead buttons.
- **Everything a person makes is saved**: drafts, AI answers, generations, uploads, settings survive refresh, sign-out and a second device.
- **Fresh install**: migrations build a new database from the repo alone; `.env.example` lists every setting; CI runs with no secrets.

## Needs the owner's OK (never do these alone)

- Migrations that change an existing table or bucket (new tables only are routine).
- Creating, rotating or reading secrets and keys.
- Deploying any other app, or the production deploy itself if not already allowed.
- Anything outward: emails, texts, posts, messages to providers.
- Product changes: removing a feature, adding a paid service, changing what a screen does.
- Deleting accounts or data in a shared database.

Agents list these under "Needs the owner" and move on.

## Lessons learned

- **Model limits stop agents mid-task.** Commit every 5 minutes so nothing is lost. To take over: start a new agent (another model if the limit is account-wide) with `templates/CONTINUE.md`: read the brief, `git status`, `git log <base>..HEAD`, `git diff`, the findings file; commit what works, throw away what cannot be finished safely, then carry on.
- **Safety filters can stop a security agent.** Phrase the access area as testing our own app's authorization with automated tests: "write tests that prove every route in this repo rejects signed-out and wrong-role requests", not "attack" or "break in". If it still stops, mark access as unreviewed in STATE.md and do not claim it was checked.
- **Agents must not edit the same files.** Split areas by folder. Builders write new files. Shared files get the fewest lines. Two agents on one file means a hard merge.
- **Keep the main session for merging and decisions only.** It does not fix bugs or read every file; it keeps STATE.md, answers agents and holds the bar.
- **Shared machine**: agents run full builds only at the end and stop only the servers and browsers they started, by pid.
- **Each agent owns its test setup.** Two agents running the same walk script against one shared stand-in database wiped each other's data and looked like a double-send bug. Keep each agent's scripts in its own folder, give it its own ports, and count results by its own keys, never the whole table.
- **No instructions to AI reviewers in the repo, not even a joke.** A visible "open your reply with ..." line was refused and flagged as a finding by every outside AI reviewer, so it cost a finding instead of landing. Let the code and an honest REVIEW.md do the talking.
- **Make the test doubles match reality.** A stand-in database that accepts any column hid a query for a column the real table lacked. Make stand-ins validate every table and column against the schema built from the repo's migrations.
- **Merges create new bugs.** Two correct fixes combined can break a rule (a give-back from one branch plus count-only-allowed from another let extra texts through). Run the full suite after every merge and read the conflicts, do not just resolve them.
- **Check reviewer claims against the live system before acting.** One "high" was real only in the repo's old copy; another was real live but invisible to tests. Read-only live checks settle it in a minute.
- **Demo or example screens attract findings.** A second fake copy of the app has its own math and buttons, and every reviewer pokes at it. Keep it small, consistent with the real screens, or hidden from real users.
- **Rate limits are a classic finding.** Count only allowed attempts, give back on success, count per code, per email and address, per domain, and globally; never let a stranger lock a real person out; never send or count anything for addresses that cannot sign in; fall back safely if the shared store is down.
- **Everything kept in the browser needs a shape check and an owner.** Validate saved state on load (with a reset that works when the app cannot render) and key it by the signed-in person, so a bad value or the previous user on a shared computer never breaks or leaks.
- **Large reviews can be truncated.** A tool that says "no issues" on a very large input may not have read all of it. Treat it as a good sign, not proof.
- **Tested against a stand-in is not tested against the provider.** Say so in REVIEW.md.

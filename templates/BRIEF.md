# <App> audit: shared brief (<YYYY-MM-DD>)

Goal: normal clicking works. Outside reviewers, with full access to the repo and the app, and their AI code reviewers, are about to look. They should find no bugs and no security holes. Find what they would find, first, and fix it.

Code: `<repo path>`, base commit `<sha>`. Stack: <framework, language, database, host>. Read `AGENTS.md`, `HANDOFF.md` and `<docs>` first.
Earlier rounds: `<commits or findings files>`. Do not report what they fixed, but check those fixes are right and complete.

## Safety rules
- Never touch the live site, the live database or any real provider. Never send an email, text or message. Do not read, print or copy any real key or env value. Local runs use made-up values and local stand-in servers only.
- Use made-up names in examples. No real customer data in findings.
- Never push or deploy. New tables: write the migration file, do not apply it, and say so. Changes to existing tables: do not write them; list under "Needs the owner".
- Stop only processes you started, by their own pid. Run full builds only at the end.

## Work rules: find it, fix it, move on
- Your own worktree and branch, cut from the base:
  `git -C <repo> worktree add <parent>/<repo>-audit-<area> -b audit/<area> <sha>`, then install dependencies. Never edit in the main checkout.
- Fix P0, P1 and P2, and any P3 that takes a minute. Smallest change that works. Failing test first where logic changes. One small commit per fix. Match the code around it. No refactors, renames or reformatting.
- A bug in another area: fix it if it is a few lines, otherwise list it under "For others".
- Commit at least every 5 minutes. Nothing may be left uncommitted.
- Before you finish: type-check, lint and all tests pass on your branch.
- Commit messages end with: `Co-Authored-By: <model> <noreply@anthropic.com>`

## Findings
File: `<working folder>/<NN>-<area>.md`. Write as you find, not at the end. One line each:
`- [P0|P1|P2|P3] title (CONFIRMED|TRACED|UNSURE). file:line. commit`
P0 = someone gets in, leaks data or loses data. P1 = wrong numbers, or a main flow breaks. P2 = visible bug. P3 = polish.
A finding counts only if you traced it in code or reproduced it. Try to disprove it first.
End the file with: "## Checked and fine" (what held up, and how), "## Not checked" (and why), "## For others", "## Needs the owner".

## The bar
- Every control that opens must close and open again, and come back right after a refresh. Try each one three times, in every state.
- Every button does the real thing, or says plainly before the tap what is needed first.
- Anything a person made or generated is still there after refresh, sign-out and on another device.

## Visual check
Taking a screenshot is not checking it. Open every one and look: overlap, cut-off or wrapped text, uneven spacing, misaligned cards, wrong colour or contrast, stretched logo, empty gaps, mixed button styles, horizontal scroll, light and dark mode, 390 and 1440. Fix it, shoot again, look again. Follow `<design doc>`: polish, no redesign. List the screens you looked at.

## Edge cases to try in your area
Races and double taps; two tabs or two devices; time zones and DST; rounding; more than 1,000 rows; partial failures shown as success; stale data; auth on every route; CSRF; rate limits per instance; hidden instructions in outside text; text box abuse; phone layout; dark mode; offline; open and close every control three times; every button tells the truth; everything a person makes is saved.

## Areas
<area> (<folders and files>) | <area> (...) | ...

## Final reply
At most 15 lines: branch, number fixed by level, P0 and P1 titles, what is left and why, what you could not check, "Needs the owner".

<!-- Changes after agents start go below as dated sections that override the rules above. -->

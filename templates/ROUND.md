# Review round <N> (fresh eyes, find AND fix)

You have NOT seen this code before. Outside reviewers are about to point their own AI code reviewers at this repo. Your job: find what their AI would find, and fix it. Normal clicking already works; we need zero edge-case bugs.

- Code: tag `round<N>-base` (`<sha>`) in repo `<merge repo path>`. Make your own worktree:
  `git -C <merge repo path> worktree add <parent>/<repo>-r<N>-<area> -b r<N>/<area> round<N>-base`, then install dependencies.
- Read `AGENTS.md`, `HANDOFF.md`, `<docs>`, then your area: <area and its folders>.
- Earlier findings are in `<working folder>/*.md`. Do not redo what they proved, but check their fixes are right.
- Each finding: prove it (failing test first, or a reproduced run), fix it with the smallest change, keep the test. One commit per fix, ending with: `Co-Authored-By: <model> <noreply@anthropic.com>`
- Use the edge-case list in `BRIEF.md`. Try each item that applies to your area.
- Before finishing: type-check, lint and all tests pass (`<check command>`).
- Never: push, deploy, touch the live site, live database or real providers, send any message, read real keys. New tables: migration file only. Product decisions: list under "Needs the owner", do not do them.
- Findings file: `<working folder>/r<N>-<area>.md`, one line each: level (P0 leak or data loss, P1 wrong number or broken flow, P2 visible bug, P3 polish), title, file:line, commit. End with "Checked and fine" and "Not checked".
- Finish by `<time>`. Final reply, 10 lines at most: counts by level, P0 and P1 titles, what you could not check.

Round <N> is the last one when it finds no P0, P1 or P2.

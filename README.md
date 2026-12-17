# vibe-code-audit

A Claude Code skill for auditing an app built with AI before other people, or their AI code reviewers, look at it. Normal clicking already works; this process finds and fixes every edge case first.

It runs: read-only inventory, a shared brief with safety rules, parallel find-and-fix agents (one per area, each in its own git worktree and branch, one commit per fix with a test), an outside second opinion with Codex CLI, a visual pass over every page and state, a merge, fresh-eyes review rounds until no P0-P2 remain, a deploy with a rollback, and an honest `REVIEW.md`.

## Contents
- `SKILL.md`: the workflow, area list, edge-case checklist, owner-approval list and lessons learned.
- `templates/BRIEF.md`: shared brief for find-and-fix agents.
- `templates/CONTINUE.md`: brief for an agent taking over a stopped one.
- `templates/ROUND.md`: brief for fresh-eyes review rounds.
- `templates/REVIEW.md`: honest guide for outside reviewers.

## Install
Copy the folder into your Claude Code skills folder:

```
cp -r vibe-code-audit ~/.claude/skills/
```

On Windows (PowerShell): `Copy-Item -Recurse vibe-code-audit $HOME\.claude\skills\`

Start a new session. Trigger it with "audit this app", "sweep", "debug everything", "vibe code audit" or "make it bug-free before review".

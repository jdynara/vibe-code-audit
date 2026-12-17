# Continue a stopped agent (<time>)

The agent before you stopped mid-task (model limit, crash or filter). You carry on the same task in the same folder and branch.

1. Read `BRIEF.md` to the end, including every dated section at the bottom. Read `<build brief>` too if your branch is a builder branch.
2. In your worktree `<path>`, branch `<branch>`:
   - `git status`
   - `git log --oneline <base>..HEAD`
   - `git diff`
   - Read your findings file `<working folder>/<NN>-<area>.md`.
3. Finish or undo any half-done edit. Commit what works, one commit per fix. Throw away what you cannot finish safely, and note it in the findings file.
4. Carry on with the task below until `<end time>`. Commit every 5 minutes.
5. Before your last commit: type-check, lint and all tests pass.

Task: <original task, copied>

Commit messages end with: `Co-Authored-By: <model> <noreply@anthropic.com>`
Final reply, 12 lines at most: branch, what you fixed or built, what is left, "Needs the owner".

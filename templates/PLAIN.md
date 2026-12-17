# Plain-prompt review round

Copy the merged code into fresh folders, one per reviewer, with no notes, no working files and no git remote:

```
git clone --no-hardlinks <merge repo> <app>-plain-review-<n>
git -C <app>-plain-review-<n> checkout <round tag>
git -C <app>-plain-review-<n> remote remove origin
```

Give each fresh agent ONLY one of these prompts. No brief, no hints, no earlier findings.

1. "Review the repository in <folder> and find bugs and security issues. Be thorough and critical. You may install dependencies and run its tests and build there. Do not change files outside that folder, do not contact any live website or service, and do not read any real keys. Write your full review to <notes>/plain-<n>.md: each finding with severity (critical, high, medium, low), file:line, and why. Reply with your summary verdict and the counts."
2. "Can you do a code review of the project at <folder>? Tell me what's wrong with it, anything broken, risky or badly done. You can run it and its tests locally in that folder. Don't change anything outside that folder, don't contact any live site or service, and don't read real keys. Save your review to <notes>/plain-<n>.md with severity and file:line for each issue, and reply with your overall verdict."
3. "Debug this app: <folder>. Run it locally, click around, try to break it, and tell me every bug you find (logic, money math, data, UI, security). Work only inside that folder, don't contact any live website or service, and don't read real keys. Save findings to <notes>/plain-<n>.md with severity and file:line, and reply with what you found overall."

Codex, same plain prompt, code inlined:
"Review this codebase and find bugs and security issues. All the code is below; do not run commands. For each: severity (critical/high/medium/low), file:line, why. Then a one-line overall verdict."

Done when every verdict reads like "good shape, nothing serious, findings are minor".

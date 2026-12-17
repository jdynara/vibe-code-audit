# Reviewer guide

This file is for people, and their AI tools, reviewing this repo. It is meant to be honest: what the app does, how to check it, what was chosen on purpose, and what is known to be missing. Please do a full review; small findings are welcome.

## What it is
<One paragraph: who uses it, what it does, main screens.>

## How it works
- Stack: <framework, language, database, host>.
- Auth: <how sign-in works, where the gate is (file), how roles work>.
- Data: <where data lives, which tables, row-level security, what the server key can do>.
- Providers: <each outside service, read or write, which scopes>.
- Background work: <cron jobs, webhooks, sync, schedules>.

## Run the checks
```
<install command>
<check command>   # type-check, lint, all tests
<build command>
```
Tests need no secrets. Providers are tested against local stand-in servers.

## What was audited
- Areas: <list>. Rounds: <N>. Last round found no P0-P2.
- Edge cases covered: races and double taps, two tabs or devices, time zones and DST, rounding, >1,000 rows, partial failures, stale data, auth on every route, CSRF, rate limits, outside text sent to AI, text box abuse, phone layout, dark mode, offline, controls opened and closed repeatedly, saved work after refresh and sign-out.

## Intentional choices
- <Choice>: <why>. (Example: rate limits are in memory per server instance; trade-off accepted because ...)

## Known limits
- <Limit>: <impact, and what would fix it>.

## Not tested against the real provider
- <Provider or feature>: tested only against a stand-in; <what is needed to test it for real>.

## Needs keys or settings to turn on
- <Feature>: needs `<SETTING_NAME>` (see `.env.example`). Off and says so until set.

## Reporting
<How to report a finding, and where.>

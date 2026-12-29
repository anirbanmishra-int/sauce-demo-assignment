# Playwright framework for the SauceDemo assignment

Playwright + TypeScript tests for https://www.saucedemo.com. The brief calls the platform "ShopEase"; it is the same site.

- What has to be delivered: `docs/assignment-brief.md` (original wording)
- Source of truth: `assignment.xlsx` in the repo root (git-ignored, local only, never commit or edit it). If a requirement or assignment is unclear, or the docs seem to disagree, check the workbook and follow it. If it is still unclear, ask the user.
- How the site really behaves, known defects, open questions: `docs/site-notes.md`

Read both before writing test cases, tests or reports. Update `site-notes.md` when you confirm something new.

## Rules

- **Always ask the user before `git commit` or `git push`.** Show what will be committed and the message, then wait for a yes. Approval covers that one commit only.
- Never read, print or edit `.env`. Use `.env.sample` for variable names; ask the user to change values.
- A test that fails because of a real site defect is a finding. Report it; do not loosen the assertion or skip it to get a green run.
- SauceDemo has no coupon feature. Coupon tests run against a mock, and every report must say so.

## Commands

| Task                      | Command                                      |
| ------------------------- | -------------------------------------------- |
| Type check                | `npm run typecheck`                          |
| Lint and format           | `npm run lint` (rewrites files)              |
| One file, no report files | `npx playwright test <path> --reporter=list` |
| By tag                    | `npx playwright test --grep @saucedemo`      |
| All tests with reports    | `npm test`                                   |
| List tests                | `npx playwright test --list --reporter=list` |

After changing code, run the type check, lint and the affected tests.

## Layout

- `src/tests/<area>/*.spec.ts`: specs. `global.setup.ts` and `global.teardown.ts` only log.
- `src/pages/common/*.page.ts`: page objects extending `BasePage` (`src/pages/base/base.ts`), exported from `index.ts`.
- `src/fixtures/*.fixture.ts`: one fixture per page object, merged in `index.ts`.
- `src/constants/index.ts`: test data and `REQUIRED_ENVS`.
- `config/environments/`: `config` object built from `.env`.

To add a page: page object, export it, fixture, add it to `mergeTests`, then the spec.

## Conventions

- Import `test` and `expect` from `src/fixtures`, not from `@playwright/test`, in specs.
- Locators: `[data-test="..."]` first, then role or text. No XPath or `waitForTimeout` in new code.
- Always `await` web-first assertions (`toHaveText`, `toHaveCount`). `expect(condition, "msg")` without a matcher checks nothing.
- Log in with `authPage.loginIfNeeded("standard_user")` unless login itself is under test.
- Give each `describe` a tag, and put the story ID in the test title, e.g. `US-003: sorts by price low to high`.
- Tests must be independent: `fullyParallel` can be on.
- Formatting is Prettier's: tabs, double quotes, 80 columns.
- Commit messages: `[TYPE]: subject`, enforced by Husky. Types: FEAT FIX DOCS STYLE REFACTOR PERF TEST BUILD CI CHORE REVERT DEPS. The pre-commit hook runs lint.

## Gotchas

- `ENV` only distinguishes `UAT`; anything else uses the QA config. `test:dev`, `test:staging` and `test:prod` use `ENV=x` syntax, which fails in npm's default shell on Windows.
- The per-test timeout comes from `QA_SPECIFIED_TIMEOUT` or `UAT_SPECIFIED_TIMEOUT`, not `TEST_TIMEOUT`.
- Any non-empty `IS_LOCAL`, even `false`, counts as true and adds 500 ms `slowMo`.
- Running the default reporters, even with `--list`, overwrites the previous custom and Ortoni reports.
- `npm run clean` deletes all reports, logs and saved sessions. Ask first if they may be execution evidence.
- Reports, logs and `*.png`/`*.jpg` are git-ignored, so evidence for a deliverable needs a deliberate `git add -f` or a separate folder.
- `npm run commit` does not commit; it runs the type check and lint.
- `BasePage.fill` logs the text it types. Do not use it for passwords.

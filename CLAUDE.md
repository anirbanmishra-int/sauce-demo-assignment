# Playwright framework for the SauceDemo assignment

Playwright + TypeScript tests for https://www.saucedemo.com. The brief calls the platform "ShopEase"; it is the same site.

- What has to be delivered: `docs/assignment-brief.md` (original wording)
- Source of truth: `deliverables/assignment.xlsx` (git-ignored, local only, never commit or edit it). If a requirement or assignment is unclear, or the docs seem to disagree, check the workbook and follow it. If it is still unclear, ask the user.
- How the site really behaves, known defects, open questions: `docs/site-notes.md`

Read both before writing test cases, tests or reports. Update `site-notes.md` when you confirm something new.

## Guides

Read the matching guide before you start, and follow it:

| Before you                                            | Read                               |
| ----------------------------------------------------- | ---------------------------------- |
| Add or move files, pages, fixtures                    | `docs/guides/architecture.md`      |
| Write or change any test code                         | `docs/guides/coding-style.md`      |
| Add a scenario or choose its tags (smoke, regression) | `docs/guides/test-suites.md`       |
| Test by hand or write a manual test case              | `docs/qa/manual-testing.md`        |
| Report or review a bug                                | `docs/qa/bug-report-template.md`   |
| Finish or review a change                             | `docs/qa/code-review-checklist.md` |
| Choose a user, browser or setting                     | `docs/qa/test-environments.md`     |
| Create a branch or commit                             | `docs/guides/git-workflow.md`      |
| Raise or merge a pull request                         | `docs/guides/pull-requests.md`     |
| Change a GitHub workflow or its settings              | `docs/guides/pipeline.md`          |

## Rules

- **Never commit or push directly to `main`.** Create a branch and use a pull request.
- **Always ask the user before `git commit`, `git push`, or opening or merging a pull request.** Show what will be committed and the message, then wait for a yes. Approval covers that one commit only.
- Never read, print or edit `.env`. Use `.env.sample` for variable names; ask the user to change values.
- A test that fails because of a real site defect is a finding. Report it; do not loosen the assertion or skip it to get a green run.
- SauceDemo has no coupon feature. Coupon tests run against a mock, and every report must say so.

## Commands

| Task                      | Command                                      |
| ------------------------- | -------------------------------------------- |
| Type check                | `npm run typecheck`                          |
| Lint and format           | `npm run lint` (rewrites files)              |
| One file, no report files | `npx playwright test <path> --reporter=list` |
| By tag                    | `npx playwright test --grep "@coupon"`       |
| All tests with reports    | `npm test`                                   |
| List tests                | `npx playwright test --list --reporter=list` |

After changing code, run the type check, lint and the affected tests.

## Layout

- `src/tests/<area>/*.spec.ts`: specs. `global.setup.ts` and `global.teardown.ts` only log.
- `src/pages/common/*.page.ts`: page objects extending `BasePage` (`src/pages/base/base.ts`), exported from `index.ts`.
- `src/api/*.api.ts`: API clients, provided through fixtures.
- `src/fixtures/*.fixture.ts`: one fixture per page object, merged in `index.ts`.
- `src/constants/index.ts`: test data.
- `config/environments/`: `config` object built from `.env`. Add a new setting there, in `.env.sample` and in `.github/workflows/run-tests.yml`. A missing or wrong setting stops the run.

To add a page: page object, export it, fixture, add it to `mergeTests`, then the spec.

## Conventions

- Import `test` and `expect` from `src/fixtures`, not from `@playwright/test`, in specs.
- Locators: `[data-test="..."]` first, then role or text. No XPath or `waitForTimeout` in new code.
- Always `await` web-first assertions (`toHaveText`, `toHaveCount`). `expect(condition, "msg")` without a matcher checks nothing.
- Log in with `authPage.loginIfNeeded("standard_user")` unless login itself is under test.
- Give each `describe` a tag, and title each test `TC number | Test case name`, e.g. `TC-US003-03 | Sorts by price low to high`. Use the number from the test case workbook if there is one.
- Tests must be independent: `fullyParallel` can be on.
- Formatting is Prettier's: tabs, double quotes, 80 columns.
- Commit messages: `[TYPE]: subject`, enforced by Husky. Types: FEAT FIX DOCS STYLE REFACTOR PERF TEST BUILD CI CHORE REVERT DEPS. The pre-commit hook runs lint.

## Gotchas

- `ENV` only distinguishes `UAT`; anything else uses the QA config. `test:dev`, `test:staging` and `test:prod` use `ENV=x` syntax, which fails in npm's default shell on Windows.
- The per-test timeout comes from `QA_SPECIFIED_TIMEOUT` or `UAT_SPECIFIED_TIMEOUT`.
- `IS_LOCAL=true` adds 500 ms `slowMo` to each action. Use `false` for normal speed.
- Running the default reporters, even with `--list`, overwrites the previous custom and Ortoni reports.
- `npm run clean` deletes all reports, logs and saved sessions. Ask first if they may be execution evidence.
- Reports, logs and `*.png`/`*.jpg` are git-ignored, so evidence for a deliverable needs a deliberate `git add -f` or a separate folder.
- `npm run commit` does not commit; it runs the type check and lint.
- `BasePage.fill` logs the text it types. Do not use it for passwords.

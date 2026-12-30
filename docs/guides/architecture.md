# Architecture

How this repo is organised and where to start. For how to write the code, see [coding-style.md](coding-style.md).

## Start here

1. `CLAUDE.md`: rules, commands and gotchas.
2. `docs/site-notes.md`: how SauceDemo really behaves.
3. [test-suites.md](test-suites.md): how tests are grouped and tagged.
4. `src/tests/coupon/coupon.spec.ts`: follow one test through its fixture to its page object.

First-time setup: `npm install`, `npx playwright install`, then copy `.env.sample` to `.env` and fill it in.

## How a test runs

```
.env -> config/environments -> playwright.config.ts
                                      |
spec -> fixture -> page object -> SauceDemo
  |
  +-> reports, logs, screenshots
```

A missing or wrong setting stops the run before any test starts.

## What goes where

| Folder                 | Holds                                | Must not hold               |
| ---------------------- | ------------------------------------ | --------------------------- |
| `src/tests/<area>/`    | Specs: steps and assertions          | Locators, URLs, helpers     |
| `src/pages/common/`    | Page objects: locators and actions   | Test data, business checks  |
| `src/api/`             | API clients: one method per endpoint | Assertions, test data       |
| `src/pages/base/`      | Code shared by every page            | Anything for a single page  |
| `src/fixtures/`        | Creating page objects, shared setup  | Assertions about a feature  |
| `src/constants/`       | Products, messages, checkout data    | Secrets                     |
| `src/mocks/<feature>/` | Local mocks, and nothing else        | Tests, real site behaviour  |
| `src/utils/helpers/`   | Functions that do not need a page    | Playwright locators         |
| `config/environments/` | URLs, timeouts, environment choice   | Test data                   |
| `types/`               | Types used in more than one place    | Types used in only one file |

## Adding a test scenario

1. Check that no existing test covers it: `npx playwright test --list --reporter=list`.
2. Give it a number and name, `TC number | Test case name` ([coding-style.md](coding-style.md)), and choose its tags ([test-suites.md](test-suites.md)).
3. Add it to the spec for that area, or create `src/tests/<area>/<feature>.spec.ts`.
4. Reuse existing page objects. Add a method, or a page, only if one is missing.
5. Put new test data in `src/constants/`.
6. Go through the [code review checklist](../qa/code-review-checklist.md).

## Adding a page

1. Check that no existing page object already covers it.
2. Create `src/pages/common/<name>.page.ts`, extending `BasePage`.
3. Export it from `src/pages/common/index.ts`.
4. Create `src/fixtures/<name>.fixture.ts` and add it to `mergeTests` in `src/fixtures/index.ts`.
5. Write the spec in `src/tests/<area>/`.

Use one page object per SauceDemo page:

| Page                 | URL                       | Page object                         |
| -------------------- | ------------------------- | ----------------------------------- |
| Login                | `/`                       | `AuthPage` (exists)                 |
| Inventory            | `/inventory.html`         | Not created yet                     |
| Product details      | `/inventory-item.html`    | Not created yet                     |
| Cart                 | `/cart.html`              | Not created yet                     |
| Customer information | `/checkout-step-one.html` | Not created yet                     |
| Order overview       | `/checkout-step-two.html` | Not created yet                     |
| Confirmation         | `/checkout-complete.html` | Not created yet                     |
| Header and menu      | Every page after login    | Not created yet; share it, not copy |

## Login sessions

`authPage.loginIfNeeded("standard_user")` reuses an encrypted session from `auth-sessions/`, or logs in and saves a new one. It restores cookies only, so each test starts with an empty cart.

## Mocks

Test the real site whenever possible. If a feature or service is not available and has to be mocked, keep the mock and its tests in their own folder, tag the tests `@mock`, and say so in every report.

The coupon mock in `src/mocks/coupon/` is an example. SauceDemo has no coupon feature, so its rules are assumptions. The `couponPage` fixture starts it only for tests that need it.

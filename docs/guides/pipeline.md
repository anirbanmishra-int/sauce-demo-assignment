# Pipeline

What GitHub Actions runs, and when. The files are in `.github/workflows/`.

| Workflow           | File               | Starts                       | Runs                                                 |
| ------------------ | ------------------ | ---------------------------- | ---------------------------------------------------- |
| Pull request       | `pull-request.yml` | Every pull request to `main` | Type check, lint, `@smoke` and `@mock` tests         |
| After merge        | `main.yml`         | Every change on `main`       | All tests except `@known-defect`                     |
| Nightly regression | `nightly.yml`      | 02:17 India time             | `@regression` tests except `@known-defect`           |
| Manual run         | `manual.yml`       | From the Actions tab         | A tag, a test name or all tests, on QA or UAT        |
| Run tests          | `run-tests.yml`    | Only when called by the rest | The shared steps: install, test, summary and reports |

Change the setup steps in `run-tests.yml` only. The other files decide when to run and which tests to pick.

## Settings

Add them under **Settings > Secrets and variables > Actions**.

- **Secrets:** `SAUCE_PASSWORD`, `CRYPTO_SECRET`
- **Variables:** `PARALLEL`, `WORKERS`, `RETRY`, `QA_URL`, `QA_SPECIFIED_TIMEOUT`, `UAT_URL`, `UAT_SPECIFIED_TIMEOUT`, `EXPECT_TIMEOUT`, `ACTION_TIMEOUT`, `NAV_TIMEOUT`

`ENV` comes from the chosen environment. `HEADLESS` and `IS_LOCAL` are fixed in `run-tests.yml`. A missing setting stops the run with a list of what is wrong.

Pull requests from a fork cannot read the secrets, so their tests fail. Use a branch in this repository.

## If a run fails

1. Open the run. The summary lists the failed tests.
2. Download the `reports-...` file at the bottom of the page. It has the HTML, Allure and Ortoni reports, screenshots, traces and logs, and is kept for 30 days.
3. Open a trace with `npx playwright show-trace <trace.zip>`.
4. Fix the test, or report the site defect and tag the test `@known-defect`. Do not loosen the assertion.

This repository is public, so its reports are too. Traces show typed text, including passwords. Use only the public SauceDemo users.

## Versions

- Ubuntu, Node, Playwright and the actions are fixed, so a run does not change by itself. Upgrade them in their own pull request.
- Node stays at 22 while Playwright is 1.59.1. The browser install stopped responding on Node 26.

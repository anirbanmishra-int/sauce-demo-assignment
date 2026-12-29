# Test environments

## Where tests run

| Name | URL                       | Notes                                          |
| ---- | ------------------------- | ---------------------------------------------- |
| QA   | https://www.saucedemo.com | The default                                    |
| UAT  | https://www.saucedemo.com | Same site by default; there is no separate UAT |

SauceDemo is a public demo site that we do not control. It can change without notice, and has no staging copy. Do not run load tests or aggressive security scans against it.

## Browser and screen

- **Browser:** Chrome. Automated tests use the Desktop Chrome settings in Playwright.
- **Desktop:** 1280 x 720 in automated tests.
- **Mobile:** 375 px wide, set by the test or in Chrome device toolbar.

## Users

The password for every user is `secret_sauce`. The site shows it on its login page.

| User                      | Use                         | What to expect                          |
| ------------------------- | --------------------------- | --------------------------------------- |
| `standard_user`           | Most tests                  | Normal behaviour                        |
| `locked_out_user`         | Refused login               | "Sorry, this user has been locked out." |
| `visual_user`             | Price finding               | Wrong prices that change between runs   |
| `problem_user`            | Second user for cart checks | Other behaviour not checked             |
| `error_user`              | Not used yet                | Not checked                             |
| `performance_glitch_user` | Not used yet                | Not checked                             |

`authPage.loginIfNeeded` currently accepts only `standard_user` and `visual_user`.

## Settings

Copy `.env.sample` to `.env`. Never commit or share `.env`.

| Variable                                          | Effect                                                      |
| ------------------------------------------------- | ----------------------------------------------------------- |
| `ENV`                                             | `UAT` uses the UAT settings; anything else uses QA          |
| `QA_URL`, `UAT_URL`                               | The site address                                            |
| `QA_SPECIFIED_TIMEOUT`, `UAT_SPECIFIED_TIMEOUT`   | Time limit for each test                                    |
| `EXPECT_TIMEOUT`, `ACTION_TIMEOUT`, `NAV_TIMEOUT` | Limits for assertions, actions and page loads               |
| `HEADLESS`                                        | `true` hides the browser                                    |
| `IS_LOCAL`                                        | Any value, even `false`, slows each action by 500 ms        |
| `PARALLEL`, `WORKERS`, `RETRY`                    | How many tests run together, and how often a failure reruns |
| `CRYPTO_SECRET`                                   | Encrypts saved sessions; at least 32 characters             |

`URL` and `TEST_TIMEOUT` must be set, but do not control the site address or the test time limit.

## CI

The three GitHub Actions workflows in `.github/workflows/` take their settings from repository secrets.

## Record with every result

Date and time, URL, browser and version, screen size, user, and whether it ran on the real site or a mock.

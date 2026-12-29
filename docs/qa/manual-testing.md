# Manual testing

How to test SauceDemo by hand, with or without written test cases.

## Prepare

1. Open Chrome in a new Incognito window, so there is no old cart or session.
2. Go to https://www.saucedemo.com.
3. Note the date, Chrome version and screen size.
4. Choose a user from [test-environments.md](test-environments.md).

## Write a test case

Write enough that someone else can repeat it:

| Field           | Example                                               |
| --------------- | ----------------------------------------------------- |
| Title           | TC-CART-02 \| Removes a product from the cart         |
| Suite and area  | Smoke, cart                                           |
| Priority        | High                                                  |
| Preconditions   | Logged in as `standard_user`; Backpack is in the cart |
| Steps           | 1. Open the cart. 2. Select Remove.                   |
| Expected result | The product disappears and the badge is cleared       |
| Actual result   | Filled in after the run                               |
| Status          | Not Run                                               |

Write the title as `TC number | Test case name`, using the [numbering rules](../guides/coding-style.md). Choose the suite with [test-suites.md](../guides/test-suites.md). Cover the normal path, wrong input, limits and layout.

## Run the test cases

1. Do the smoke cases first. Stop if one fails.
2. Then run the regression cases, High priority first.
3. Follow the steps exactly and compare with the expected result.
4. Record the actual result and status.
5. For each failure, take a screenshot and write a [bug report](bug-report-template.md).

| Status  | Use it when                                            |
| ------- | ------------------------------------------------------ |
| Not Run | You have not tried it                                  |
| Passed  | The actual result matches the expected result          |
| Failed  | It does not match, even if the defect is already known |
| Blocked | Something else stops you from running it               |
| Skipped | You decided not to run it; write the reason            |

Never fill in a result for a test you did not run.

## Exploratory testing

Set a 30-minute limit and one goal, and write down what you try. Good areas for SauceDemo:

- **Checkout order:** Back, reload, and opening steps by URL
- **Form values:** spaces, symbols, very long text, accents
- **Sessions:** two tabs, logging out in one, changing user
- **Cart:** add and remove from each page, then reload
- **Small screens:** Chrome device toolbar at 375 px
- **Keyboard only:** Tab, Enter and visible focus
- **Extra features:** Generate PDF order, Reset App State, Dynamic Catalog

Repeat anything odd, then add confirmed behaviour to `docs/site-notes.md` with the date.

## Things to know

- Sessions last about 10 minutes, so a sudden return to login may be a timeout.
- The cart is stored in the browser and stays after logout. Use a new Incognito window for a clean start.
- Validation errors appear one at a time.
- Do not type real personal data. Use Test / User / 12345.

## Finish

- Every planned case has a status, and every failure has a bug report.
- Evidence is saved outside the generated report folders, because `npm run clean` deletes those.
- Totals are recorded: run, passed, failed, blocked and skipped.

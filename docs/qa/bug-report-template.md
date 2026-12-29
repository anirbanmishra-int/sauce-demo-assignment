# Bug report and review

Copy the template for each bug. The person reviewing it uses the checklist below.

## Before you report

- Repeat it at least twice in a new browser session.
- Check `docs/site-notes.md` in case it is already known.
- Find what it breaks: a requirement, or behaviour confirmed in the site notes. If there is neither, raise it as a question.
- Note the user. `visual_user`, `problem_user` and `error_user` may be faulty on purpose.

## Template

```markdown
# BUG-<number>: <what goes wrong, and where>

| Field       | Value                                   |
| ----------- | --------------------------------------- |
| Requirement | <story or ticket, if any>               |
| Test        | <TC number, if any>                     |
| Severity    | Critical / High / Medium / Low          |
| Priority    | P1 / P2 / P3                            |
| Status      | New                                     |
| Found on    | <date>                                  |
| Environment | <URL, browser and version, screen size> |
| User        |                                         |
| Source      | Real site / Mock                        |
| How often   | Always / Sometimes (x of y tries)       |

## Steps

1.

## Expected result

<and where this expectation comes from>

## Actual result

## Evidence

<screenshot, log or report link>
```

## Severity and priority

| Severity | Meaning                                     | SauceDemo example                        |
| -------- | ------------------------------------------- | ---------------------------------------- |
| Critical | Nobody can buy, or accounts are exposed     | Login fails for every user               |
| High     | A main step gives a wrong result            | An empty cart can be ordered             |
| Medium   | A feature is wrong, but customers can go on | Postal code accepts `!!`                 |
| Low      | Cosmetic                                    | Error text is cut off inside its red box |

Severity is the damage. Priority is how soon to fix it: P1 now, P2 next, P3 later.

## Review checklist

- [ ] The title says what is wrong and where.
- [ ] Someone else can follow the steps without asking.
- [ ] The expected result has a source: a requirement, or a clearly stated assumption.
- [ ] The evidence shows the problem and contains no private data.
- [ ] It is not a duplicate, and not a fault in the test or mock.
- [ ] Severity matches the table above.

**Decision:** Accepted / Rejected / Duplicate / Needs more information / Question for the product owner

**Status flow:** New -> Accepted -> Fixed -> Retested -> Closed. Reopen it if the retest fails.

## Filled-in example

This behaviour was observed on 29 December 2026.

> **BUG-EXAMPLE: An order can be completed with an empty cart**
>
> - **Requirement:** none written; an order should contain a product
> - **Severity and priority:** High, P2
> - **Environment:** https://www.saucedemo.com, Chrome 158, 1280 x 800
> - **User:** standard_user
> - **How often:** observed once; repeat it before raising a real report
>
> **Steps**
>
> 1. Log in. Do not add a product.
> 2. Open the cart and select Checkout.
> 3. Enter Test, User, 12345 and select Continue.
> 4. Select Finish.
>
> **Expected:** checkout is blocked, because the cart is empty (assumption; no written requirement).
>
> **Actual:** the overview shows a total of $0.00, and then "Thank you for your order!"
>
> **Evidence:** attach a screenshot of the overview and the confirmation page.

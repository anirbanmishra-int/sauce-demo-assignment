# Test suites and tags

How to decide whether a new SauceDemo test is smoke, regression or something else, and how to tag it.

## Choose the suite

Ask these questions in order:

1. **If this fails, is the shop unusable or unsafe?** For example, nobody can log in or place an order. If it is also fast and stable, tag it `@smoke` and `@regression`.
2. **Does it check a feature that should keep working after every change?** Tag it `@regression`. Most tests belong here.
3. **Is it a one-off check, or a matter of opinion**, such as whether a page looks good? Test it by hand ([manual-testing.md](../qa/manual-testing.md)). Do not automate it.

| Suite         | Question it answers              | Size and speed                  | Run it                            |
| ------------- | -------------------------------- | ------------------------------- | --------------------------------- |
| `@smoke`      | Is the shop worth testing today? | About 10 tests, under 2 minutes | Before other testing, each change |
| `@regression` | Did a change break anything?     | Every stable automated test     | Before a merge or release         |

Every smoke test is also a regression test, so it carries both tags.

## Tags

Titles use `TC number | Test case name` ([coding-style.md](coding-style.md)).

Give each test a suite tag and an area tag. Add a type tag only if it helps someone run that group.

| Kind   | Tags                                                                          |
| ------ | ----------------------------------------------------------------------------- |
| Site   | `@saucedemo`, on every `describe` that tests the real site                    |
| Suite  | `@smoke`, `@regression`                                                       |
| Area   | `@login`, `@products`, `@sorting`, `@cart`, `@checkout`, `@logout`, `@coupon` |
| Type   | `@security`, `@ui`, `@mobile`, `@api`                                         |
| Status | `@known-defect`: fails because of a reported site defect                      |
| Source | `@mock`: runs against a mock, not the real site                               |

Before creating a new tag, check that none of these fit. If you add one, add it to this table.

```ts
test.describe("Cart", { tag: ["@saucedemo", "@cart"] }, () => {
	test(
		"TC-CART-01 | Adds a product to the cart",
		{ tag: ["@smoke", "@regression"] },
		async () => {},
	);

	test(
		"TC-CART-03 | Keeps the cart after a reload",
		{ tag: "@regression" },
		async () => {},
	);
});
```

## SauceDemo examples

| Scenario                            | Suite      | Why                                      |
| ----------------------------------- | ---------- | ---------------------------------------- |
| Log in with valid details           | Smoke      | Nothing works without it                 |
| Refuse a wrong password             | Smoke      | Basic protection                         |
| Protected pages need a login        | Smoke      | Basic protection                         |
| Show all products                   | Smoke      | Nothing to buy without it                |
| Add a product to the cart           | Smoke      | Needed for every order                   |
| Remove a product from the cart      | Smoke      | Customers can correct an order           |
| Submit customer information         | Smoke      | Needed for every order                   |
| Show the correct order total        | Smoke      | A wrong total is a serious problem       |
| Complete an order                   | Smoke      | The purpose of the shop                  |
| Log out                             | Smoke      | Ends the session                         |
| Sort by name and price              | Regression | Useful, but customers can buy without it |
| Required-field messages at checkout | Regression | Important detail, not the main path      |
| Cart kept after a reload            | Regression | Supports the main path                   |
| Very long or unusual form values    | Regression | Edge case                                |
| Layout at 375 px                    | Regression | Add `@ui` and `@mobile`                  |
| Order with an empty cart            | Regression | Add `@known-defect`; the site allows it  |
| Prices for `visual_user`            | Regression | Add `@known-defect`; prices are wrong    |

These are examples of how to choose. They do not mean the test already exists. To see what does, run `npx playwright test --list --reporter=list`.

## Keep smoke small

- Do not put known defects in smoke. A suite that is always red gets ignored.
- Use `standard_user`. The other users may be faulty on purpose.
- Do not tag mock tests as smoke, because they say nothing about the real site.
- If smoke grows past about 12 tests, move the least important one to regression only.
- Move an unstable test out of smoke until its cause is fixed.

## Known defects

- Keep the correct expected result and let the test fail. Do not skip it.
- Add `@known-defect` and link the bug report in a comment.
- Remove the tag when the site is fixed.

## Run a suite

Keep the quotes, because PowerShell treats a bare `@` as its own syntax.

```bash
npx playwright test --grep "@smoke" --reporter=list
npx playwright test --grep "@regression" --reporter=list

# One area
npx playwright test --grep "@cart" --reporter=list

# Regression without known defects
npx playwright test --grep "@regression" --grep-invert "@known-defect" --reporter=list
```

On GitHub, the "Manual run" workflow runs any tag. See the [pipeline guide](pipeline.md) for what runs automatically.

## If a smoke test fails

1. Stop further testing.
2. Repeat the steps by hand.
3. If the site is broken, write a [bug report](../qa/bug-report-template.md). If the test is broken, fix its cause.

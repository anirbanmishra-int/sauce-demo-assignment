# Coding style

The aim is low maintenance: when the site changes, one file should need a fix. For folders, see [architecture.md](architecture.md).

These rules apply to new code. Some older code breaks them (see the end). Do not copy it, and do not rewrite it unless asked.

## Locators

Use the first option that works:

1. `data-test` attribute: `page.locator('[data-test="checkout"]')`
2. Role and name: `page.getByRole("button", { name: "Checkout" })`
3. Label or placeholder
4. Visible text, only when the text is stable

Never use XPath, styling classes such as `.btn_primary`, or generated IDs.

- Define each locator once, in its page object. Never in a spec.
- Pick an item by what it is, not by its position:

```ts
// Good
page
	.locator('[data-test="inventory-item"]')
	.filter({ hasText: "Sauce Labs Backpack" });

// Avoid
page.locator('[data-test="inventory-item"]').nth(0);
```

Position is fine when the order itself is being tested, as in sorting.

## Page objects

- Name methods after what the user does: `addToCart(product)`, not `clickButton()`.
- Expose locators and actions. Leave checks of the expected result to the spec.
- An action may wait until its own page is ready.
- Search for an existing method before writing a new one.
- Do not add `BasePage` methods that only rename a Playwright method.
- Do not use `BasePage.fill` for passwords, because it logs the text.

## Assertions and waiting

```ts
// Good: retries until it passes or times out
await expect(cartPage.items).toHaveCount(2);

// Wrong: checks once, and can fail at random
expect(await cartPage.items.count()).toBe(2);

// Wrong: checks nothing
expect(isVisible, "should be visible");
```

- No `waitForTimeout`, `BasePage.wait`, `networkidle` or `force: true`. Wait for something the user can see.
- Do not raise a timeout or add a retry to hide a flaky test. Find the cause.
- Do not loosen or skip an assertion because of a site defect. Report the defect.
- Calculate money in cents to avoid rounding errors.

## Tests

```ts
import { test, expect } from "../../fixtures";

test.describe("Sorting", { tag: ["@saucedemo", "@sorting"] }, () => {
	test(
		"TC-SORTING-01 | Sorts products by price low to high",
		{ tag: "@regression" },
		async () => {
			// arrange, act, assert
		},
	);
});
```

- Write the title as `TC number | Test case name` (see below).
- Give every test a suite tag and an area tag ([test-suites.md](test-suites.md)).
- Test one behaviour per test.
- Each test must pass alone and in any order.
- No `if` or `try/catch` that lets a test pass without checking.
- Put repeated setup in a fixture.

### Test case number and name

Every test, automated or manual, uses this format:

```
TC-<AREA>-<number> | <Test case name>

TC-LOGIN-01 | Logs in with valid details
TC-CART-02 | Removes a product from the cart
```

- **Area:** the area tag in capitals, such as `LOGIN`, `PRODUCTS`, `SORTING`, `CART`, `CHECKOUT` or `LOGOUT`.
- **Number:** two digits, and the next free one in that area. Search the repo and any manual test cases first.
- **Name:** the behaviour being checked, starting with a verb.
- If the test case already has a number, use that number.
- Never reuse or change a number, even after a test is deleted. Reports and bugs refer to it.
- If the same case is both manual and automated, both use the same number.

To run one test, search by its number only. In `--grep`, `|` means "or":

```bash
npx playwright test --grep "TC-CART-02" --reporter=list
```

## Test data

- Products, messages and form values go in `src/constants/`.
- URLs come from the config. Use relative paths: `page.goto("/cart.html")`.
- Secrets go in `.env` only. Never read, print or commit it.

## Naming

| Item        | Style                | Example            |
| ----------- | -------------------- | ------------------ |
| Page object | `<name>.page.ts`     | `cart.page.ts`     |
| Fixture     | `<name>.fixture.ts`  | `cart.fixture.ts`  |
| Spec        | `<feature>.spec.ts`  | `sorting.spec.ts`  |
| Class       | PascalCase           | `CartPage`         |
| Method      | camelCase, verb      | `removeProduct`    |
| Constant    | UPPER_SNAKE_CASE     | `CHECKOUT_DETAILS` |
| Tag         | lower case, with `@` | `@smoke`           |

## Before you finish

Run the type check, lint and affected tests, then use the [code review checklist](../qa/code-review-checklist.md).

## Older code that breaks these rules

- `sauceDemo.page.ts`: XPath and `.nth()`.
- `auth.fixture.ts`: hard-coded URL.
- `saucedemo.spec.ts`: titles without a number or a clear name, commented-out code.
- `base.ts`: many thin wrappers, and a fixed `wait`.

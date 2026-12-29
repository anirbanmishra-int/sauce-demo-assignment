# Site notes

Observed on https://www.saucedemo.com as `standard_user` in Chrome on 2026-12-29, unless stated otherwise.

## Confirmed behaviour

- **Login guard:** opening `/inventory.html` or `/cart.html` logged out returns to `/` with "Epic sadface: You can only access '<path>' when you are logged in."
- **Products:** 6 items, listed in `SAUCE_DEMO_PRODUCTS`. Details page: `/inventory-item.html?id=<n>`.
- **Sorting:** `az`, `za`, `lohi`, `hilo` all order correctly. Two products share the price $15.99.
- **Cart:** the badge matches the item count and is absent when empty. Each product had quantity 1; no quantity control was seen.
- **Checkout path:** `/cart.html`, `/checkout-step-one.html`, `/checkout-step-two.html`, `/checkout-complete.html`.
- **Checkout errors:** "Error: First Name is required", "Error: Last Name is required", "Error: Postal Code is required", shown one at a time.
- **Totals:** $39.98 + $3.20 tax = $43.18, which fits 8% tax. Only one basket was checked.
- **Completion:** "Thank you for your order!", and the cart is emptied.
- **Logout:** returns to `/` and removes the `session-username` cookie.

## Likely defects

1. Checkout can be opened with an empty cart. Finishing an empty order was not tried.
2. Postal code accepts `!!`.
3. The long login-guard error is cut off inside its red box.
4. `visual_user` sees wrong prices that change between runs (Backpack $53.01, then $54.94, expected $29.99). Probably deliberate for this user. The existing `sauce 1` test fails because of it.

## Not checked yet

- Wrong, empty or locked-out login
- `problem_user`, `performance_glitch_user`, `error_user`
- Generate PDF order, Reset App State, Dynamic Catalog (Lazy Load, Spinner, Slider): none has a user story
- Mobile layouts, accessibility

## Open questions

- **Coupons:** assignments 3 and 4 need them, but no user story mentions them and no coupon field was seen on the site.
- **Coupon API:** `/api/v1/coupons/validate` has no host in the brief.
- **Numbering:** sheet "Assignment-5" is titled "Assignment 6". One may be missing.
- **Tax:** the brief gives no rate or rounding rule.

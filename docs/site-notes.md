# Site notes

Observed on https://www.saucedemo.com as `standard_user` in Chrome on 2026-12-29, unless stated otherwise.

## Confirmed behaviour

- **Login errors** (all start "Epic sadface: "): wrong password or unknown user, "Username and password do not match any user in this service"; empty username, "Username is required"; empty password, "Password is required"; `locked_out_user`, "Sorry, this user has been locked out."
- **Login input:** usernames are case-sensitive and not trimmed. Eight failed logins caused no lockout.
- **Login guard:** opening `/inventory.html` or `/cart.html` logged out returns to `/` with "Epic sadface: You can only access '<path>' when you are logged in."
- **Products:** 6 items: Sauce Labs Backpack $29.99, Sauce Labs Bike Light $9.99, Sauce Labs Bolt T-Shirt $15.99, Sauce Labs Fleece Jacket $49.99, Sauce Labs Onesie $7.99, Test.allTheThings() T-Shirt (Red) $15.99. Details page: `/inventory-item.html?id=<n>`.
- **Sorting:** `az`, `za`, `lohi`, `hilo` all order correctly. Two products share the price $15.99. The sort resets to `az` after opening a product and returning.
- **Cart:** the badge matches the item count and is absent when empty. Each product had quantity 1; no quantity control was seen.
- **Checkout path:** `/cart.html`, `/checkout-step-one.html`, `/checkout-step-two.html`, `/checkout-complete.html`.
- **Checkout errors:** "Error: First Name is required", "Error: Last Name is required", "Error: Postal Code is required", shown one at a time.
- **Totals:** eight baskets (each product alone, all six, and one of $39.98) fit 8% tax rounded to the nearest cent.
- **Cancel:** goes to the cart from step one and to the inventory from step two. The cart is kept.
- **Completion:** "Thank you for your order!", and the cart is emptied.
- **Logout:** returns to `/` and removes the `session-username` cookie (about 10 minutes' life, no `HttpOnly` or `Secure`). Back and a second tab are also blocked.
- **Cart storage:** `localStorage` key `cart-contents`; it survives reload, logout and login.

## Likely defects

1. Checkout works with an empty cart: a $0.00 order finishes with the success message.
2. Postal code accepts `!!`. All three checkout fields accept a single space, and 300 characters.
3. The long login-guard error is cut off inside its red box.
4. `visual_user` sees wrong prices that change between runs (Backpack $53.01, then $54.94, expected $29.99). Probably deliberate for this user. The existing `sauce 1` test fails because of it.
5. `/checkout-step-two.html` opens by URL without customer details, with Finish available.
6. `/checkout-complete.html` shows the success message by URL with no order placed; the cart stays full.
7. The cart left by one user is shown to the next user in the same browser.
8. Setting the `session-username` cookie by hand opens the inventory without a login.
9. Browser Back after an order shows an empty overview with Finish available.
10. `/inventory-item.html?id=999` shows "ITEM NOT FOUND", price "$√-1" and an Add to cart button.

## Not checked yet

- `problem_user`, `performance_glitch_user`, `error_user`
- Generate PDF order, Reset App State, Dynamic Catalog (Lazy Load, Spinner, Slider): none has a user story
- Mobile layouts (only checked: no sideways scrolling at 375 px on three pages), accessibility

## Open questions

- **Coupons:** assignments 3 and 4 need them, but no user story mentions them and no coupon field was seen on the site. Decided 2026-12-29: use a local mock with the rules on the Assumptions sheet of `deliverables/assignment-2/Test-Cases.xlsx`; automate only the five Assignment 3 scenarios first.
- **Coupon API:** `/api/v1/coupons/validate` has no host in the brief.
- **Numbering:** sheet "Assignment-5" is titled "Assignment 6". One may be missing.
- **Tax:** the brief gives no rate or rounding rule.

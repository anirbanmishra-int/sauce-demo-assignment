# Assignment brief

Converted from `assignment.xlsx`. The wording is the original; do not edit it. Interpretation belongs in `site-notes.md`.

## Sheet: User Story

### Project: SauceDemo - E-commerce Application

### Epic EP-01: User Authentication

#### US-001: Customer Login

Description: As a registered customer, I want to log in using my username and password so that I can access the shopping application.

Acceptance Criteria:

- The user should be able to log in using valid credentials.
- The system should display an appropriate error message for invalid credentials.
- Mandatory field validation should be implemented for username and password.
- The user should be redirected to the inventory page after successful login.
- The system should prevent unauthorized access to protected pages.

### Epic EP-02: Product Inventory Management

#### US-002: View Available Products

Description: As a customer, I want to view available products so that I can select products for purchase.

Acceptance Criteria:

- The inventory page should display available products.
- Each product should display its name, image, description and price.
- Each product should have an Add to Cart option.
- The user should be able to navigate to individual product details.
- The product listing should display the correct product information.

#### US-003: Sort Products

Description: As a customer, I want to sort products based on price and product name so that I can easily find products according to my preferences.

Acceptance Criteria:

- Products should be sortable by name in ascending order.
- Products should be sortable by name in descending order.
- Products should be sortable by price from low to high.
- Products should be sortable by price from high to low.
- The product listing should update according to the selected sorting option.

### Epic EP-03: Shopping Cart Management

#### US-004: Add Products to Shopping Cart

Description: As a customer, I want to add products to my shopping cart so that I can purchase multiple products together.

Acceptance Criteria:

- The user should be able to add a product to the shopping cart.
- The cart icon should display the updated item count.
- The selected product should appear in the shopping cart.
- The product name, quantity and price should be displayed correctly.
- The user should be able to add multiple products to the cart.

#### US-005: Remove Products from Shopping Cart

Description: As a customer, I want to remove products from my shopping cart so that I can modify my selection before checkout.

Acceptance Criteria:

- The user should be able to remove an added product.
- The cart item count should be updated after removal.
- The removed product should no longer appear in the shopping cart.
- The cart should reflect the updated product selection.
- The user should be able to continue shopping after removing a product.

### Epic EP-04: Checkout Management

#### US-006: Enter Customer Information

Description: As a customer, I want to provide my checkout information so that I can proceed with my purchase.

Acceptance Criteria:

- The user should be able to enter first name, last name and postal code.
- Mandatory field validation should be implemented.
- The system should display appropriate validation messages for missing information.
- The user should be able to proceed to the checkout overview after submitting valid information.

#### US-007: Review Order Summary

Description: As a customer, I want to review my order summary before placing the order so that I can verify the selected products and total payable amount.

Acceptance Criteria:

- The order summary should display all selected products.
- Product names, quantities and prices should be displayed correctly.
- The item total should be calculated correctly.
- Applicable tax should be displayed.
- The final order total should reflect the item total and tax.
- The user should be able to cancel or complete the checkout process.

#### US-008: Complete Purchase

Description: As a customer, I want to complete my purchase so that I can receive confirmation that my order has been placed.

Acceptance Criteria:

- The user should be able to complete the checkout process.
- The system should display an order confirmation message.
- The confirmation page should indicate successful order completion.
- The user should be able to return to the product inventory page.
- The shopping cart should be cleared after successful checkout.

### Epic EP-05: Session Management

#### US-009: Customer Logout

Description: As a customer, I want to log out of the application so that my shopping session is securely terminated.

Acceptance Criteria:

- The user should be able to log out using the application menu.
- The system should redirect the user to the login page.
- The user should not be able to access protected pages without logging in again.
- The application should terminate the authenticated session after logout.

## Sheet: Requirement

- Sample platform business context
- https://www.saucedemo.com/?utm_source=chatgpt.com
- Provide the following information along with the user story.
- **Parameter:** Details
- **Platform:** ShopEase
- **Application Type:** Responsive E-commerce Web Application
- **User Type:** Registered Customer
- **Browser:** Chrome
- **Frontend:** Web application
- **Backend:** REST APIs
- **Automation Framework:** Playwright with TypeScript
- **API Testing:** Postman / Playwright API
- **AI Tools:** ChatGPT / GitHub Copilot
- **Test Environment:** QA

## Sheet: Assignment-1

### Assignment 1 - AI-assisted Requirement Gap Analysis

Ask him to analyse the user story and identify:

- Missing business requirements.
- Ambiguous acceptance criteria.
- Missing validation rules.
- Negative and edge-case scenarios.
- Security-related considerations.
- Questions that should be clarified with the BA.

Expected deliverable: Requirement Gap Analysis Report.

## Sheet: Assignment-2

### Assignment 2 - AI-assisted Test Case Generation

Generate comprehensive test cases covering:

- Positive scenarios.
- Negative scenarios.
- Boundary-value scenarios.
- Functional scenarios.
- UI/UX scenarios.
- Security scenarios.
- Regression scenarios.

Expected deliverable: Test Case Excel Sheet.

## Sheet: Assignment-3

### Assignment 3 - AI-assisted Automation Development

- Develop Playwright automation scripts using TypeScript.

Automate at least:

- Apply a valid coupon.
- Apply an invalid coupon.
- Apply an expired coupon.
- Remove an applied coupon.
- Verify the final payable amount.

Expected deliverable: Working automation scripts with proper assertions, reusable functions and execution evidence.

## Sheet: Assignment-4

### Assignment 4 - API Test Automation

- Design API test scenarios for coupon validation.

Sample API endpoint:

- POST /api/v1/coupons/validate

Sample request:

```json
{
	"coupon_code": "SAVE10",
	"cart_total": 1500,
	"user_id": "USR001"
}
```

Expected response example:

```json
{
	"success": true,
	"coupon_code": "SAVE10",
	"discount": 150,
	"final_amount": 1350
}
```

Expected deliverable: API test scripts covering positive, negative and boundary scenarios, including response schema validation.

## Sheet: Assignment-5

### Assignment 6 - Automation Execution and Reporting

Execute the developed test suite and prepare:

- Total test cases executed.
- Passed test cases.
- Failed test cases.
- Skipped test cases.
- Defects identified.
- Screenshots and execution logs.

Expected deliverable: Automation Execution Report.

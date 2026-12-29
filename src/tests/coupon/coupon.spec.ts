import { COUPON_AMOUNTS, COUPON_CODES, COUPON_MESSAGES } from "../../constants";
import { expect, test } from "../../fixtures";

const { withCoupon, withoutCoupon } = COUPON_AMOUNTS;

// SauceDemo has no coupon feature. These tests run against a local mock.
test.describe(
	"Coupon (mock)",
	{ tag: ["@mock", "@coupon", "@regression"] },
	() => {
		test("TC-COUPON-01 | Applies a valid coupon", async ({ couponPage }) => {
			await couponPage.applyCoupon(COUPON_CODES.valid);

			await expect(couponPage.message).toHaveText(COUPON_MESSAGES.applied);
			await expect(couponPage.discount).toBeVisible();
			await expect(couponPage.discount).toHaveText(withCoupon.discount);
		});

		test("TC-COUPON-02 | Refuses an invalid coupon", async ({ couponPage }) => {
			await couponPage.applyCoupon(COUPON_CODES.invalid);

			await expect(couponPage.message).toHaveText(COUPON_MESSAGES.invalid);
			await expect(couponPage.discount).toBeHidden();
			await expect(couponPage.finalAmount).toHaveText(
				withoutCoupon.finalAmount,
			);
		});

		test("TC-COUPON-03 | Refuses an expired coupon", async ({ couponPage }) => {
			await couponPage.applyCoupon(COUPON_CODES.expired);

			await expect(couponPage.message).toHaveText(COUPON_MESSAGES.expired);
			await expect(couponPage.discount).toBeHidden();
			await expect(couponPage.finalAmount).toHaveText(
				withoutCoupon.finalAmount,
			);
		});

		test("TC-COUPON-04 | Removes an applied coupon", async ({ couponPage }) => {
			await couponPage.applyCoupon(COUPON_CODES.valid);
			await expect(couponPage.discount).toBeVisible();

			await couponPage.removeCoupon();

			await expect(couponPage.message).toHaveText(COUPON_MESSAGES.removed);
			await expect(couponPage.discount).toBeHidden();
			await expect(couponPage.tax).toHaveText(withoutCoupon.tax);
			await expect(couponPage.finalAmount).toHaveText(
				withoutCoupon.finalAmount,
			);
		});

		test("TC-COUPON-05 | Shows the final payable amount", async ({
			couponPage,
		}) => {
			await expect(couponPage.finalAmount).toHaveText(
				withoutCoupon.finalAmount,
			);

			await couponPage.applyCoupon(COUPON_CODES.valid);

			await expect(couponPage.discount).toHaveText(withCoupon.discount);
			await expect(couponPage.tax).toHaveText(withCoupon.tax);
			await expect(couponPage.finalAmount).toHaveText(withCoupon.finalAmount);
		});
	},
);

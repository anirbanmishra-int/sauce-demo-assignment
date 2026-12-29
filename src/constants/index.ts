/**
 * @description List of required environment variables for the application.
 */
export const REQUIRED_ENVS: string[] = [
	"IS_LOCAL",
	"ENV",
	"PARALLEL",
	"HEADLESS",
	"RETRY",
	"WORKERS",
	"URL",
	"TEST_TIMEOUT",
	"EXPECT_TIMEOUT",
	"ACTION_TIMEOUT",
	"NAV_TIMEOUT",
	"CRYPTO_SECRET",
];

export const SAUCE_DEMO_PRODUCTS = [
	{
		title: "Sauce Labs Backpack",
		price: "$29.99",
		imgId: "item-4-img-link",
	},
	{
		title: "Sauce Labs Bike Light",
		price: "$9.99",
		imgId: "item-0-img-link",
	},
	{
		title: "Sauce Labs Bolt T-Shirt",
		price: "$15.99",
		imgId: "item-1-img-link",
	},
	{
		title: "Sauce Labs Fleece Jacket",
		price: "$49.99",
		imgId: "item-5-img-link",
	},
	{
		title: "Sauce Labs Onesie",
		price: "$7.99",
		imgId: "item-2-img-link",
	},
	{
		title: "Test.allTheThings() T-Shirt (Red)",
		price: "$15.99",
		imgId: "item-3-img-link",
	},
];

/** Coupon MOCK data. The basket is one Backpack at $29.99. */
export const COUPON_CODES = {
	valid: "SAVE10",
	invalid: "INVALID99",
	expired: "OLD10",
};

export const COUPON_MESSAGES = {
	applied: "Coupon SAVE10 applied",
	invalid: "Coupon code is not valid",
	expired: "Coupon has expired",
	removed: "Coupon removed",
};

export const COUPON_AMOUNTS = {
	withoutCoupon: { tax: "$2.40", finalAmount: "$32.39" },
	withCoupon: { discount: "-$3.00", tax: "$2.16", finalAmount: "$29.15" },
};

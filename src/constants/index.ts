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
	wrongTotal: "cart_total must be a number greater than zero",
};

export const COUPON_AMOUNTS = {
	withoutCoupon: { tax: "$2.40", finalAmount: "$32.39" },
	withCoupon: { discount: "-$3.00", tax: "$2.16", finalAmount: "$29.15" },
};

/** Coupon MOCK API data: the sample request and response from the brief. */
export const COUPON_API_REQUEST = {
	coupon_code: "SAVE10",
	cart_total: 1500,
	user_id: "USR001",
};

export const COUPON_API_RESPONSE = {
	success: true,
	coupon_code: "SAVE10",
	discount: 150,
	final_amount: 1350,
};

/** SAVE10 is valid in the mock until the end of 31 December 2099, UTC. */
export const COUPON_EXPIRY = {
	lastValidSecond: "2099-12-31T23:59:59Z",
	firstExpiredSecond: "2100-01-01T00:00:00Z",
};

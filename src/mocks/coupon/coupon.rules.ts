/**
 * MOCK coupon rules. SauceDemo has no coupon feature, so these rules are
 * assumptions, not real behaviour. All amounts are in cents.
 */
export const MOCK_ITEM = { name: "Sauce Labs Backpack", cents: 2999 };

const TAX_PERCENT = 8;

const COUPONS: Record<string, { percentOff: number; expiresOn: string }> = {
	SAVE10: { percentOff: 10, expiresOn: "2099-12-31" },
	OLD10: { percentOff: 10, expiresOn: "2020-12-31" },
};

export type CouponResult = {
	status: number;
	body:
		| {
				success: true;
				coupon_code: string;
				discount: number;
				final_amount: number;
		  }
		| { success: false; message: string };
};

const refuse = (status: number, message: string): CouponResult => ({
	status,
	body: { success: false, message },
});

export const toCents = (amount: number): number => Math.round(amount * 100);

const percentOf = (cents: number, percent: number): number =>
	Math.round((cents * percent) / 100);

/** Checks a request sent to POST /api/v1/coupons/validate. */
export function validateCoupon(
	request: unknown,
	now: Date = new Date(),
): CouponResult {
	const { coupon_code, cart_total, user_id } = (request ?? {}) as Record<
		string,
		unknown
	>;

	if (typeof coupon_code !== "string" || !coupon_code.trim()) {
		return refuse(400, "coupon_code is required");
	}
	if (typeof cart_total !== "number" || cart_total <= 0) {
		return refuse(400, "cart_total must be a number greater than zero");
	}
	if (typeof user_id !== "string" || !user_id.trim()) {
		return refuse(400, "user_id is required");
	}

	const code = coupon_code.trim().toUpperCase();
	const coupon = Object.hasOwn(COUPONS, code) ? COUPONS[code] : undefined;
	if (!coupon) {
		return refuse(422, "Coupon code is not valid");
	}
	if (now > new Date(`${coupon.expiresOn}T23:59:59.999Z`)) {
		return refuse(422, "Coupon has expired");
	}

	const total = toCents(cart_total);
	const discount = percentOf(total, coupon.percentOff);
	return {
		status: 200,
		body: {
			success: true,
			coupon_code: code,
			discount: discount / 100,
			final_amount: (total - discount) / 100,
		},
	};
}

/** Works out the order summary. The discount is taken off before tax. */
export function calculateTotals(itemCents: number, discountCents: number) {
	const taxable = itemCents - discountCents;
	const tax = percentOf(taxable, TAX_PERCENT);
	return {
		itemTotal: itemCents,
		discount: discountCents,
		tax,
		finalAmount: taxable + tax,
	};
}

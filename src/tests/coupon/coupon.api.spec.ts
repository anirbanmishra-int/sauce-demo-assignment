import {
	COUPON_API_REQUEST,
	COUPON_API_RESPONSE,
	COUPON_CODES,
	COUPON_EXPIRY,
	COUPON_MESSAGES,
} from "../../constants";
import { expect, test } from "../../fixtures";

const refusedBody = (message: unknown) => ({ success: false, message });

// SauceDemo has no coupon API. These tests run against a local mock.
test.describe(
	"Coupon API (mock)",
	{ tag: ["@mock", "@coupon", "@api", "@regression"] },
	() => {
		test("TC-COUPON-12 | Accepts the valid sample request", async ({
			couponApi,
		}) => {
			const { status, body } = await couponApi.validate(COUPON_API_REQUEST);

			expect(status).toBe(200);
			expect(body).toStrictEqual(COUPON_API_RESPONSE);
		});

		test("TC-COUPON-13 | Returns a success response that matches the schema", async ({
			couponApi,
		}) => {
			const { status, body } = await couponApi.validate(COUPON_API_REQUEST);

			expect(status).toBe(200);
			// Fails on a missing field, an extra field or a wrong type
			expect(body).toStrictEqual({
				success: expect.any(Boolean),
				coupon_code: expect.any(String),
				discount: expect.any(Number),
				final_amount: expect.any(Number),
			});
		});

		test("TC-COUPON-14 | Refuses an unknown coupon", async ({ couponApi }) => {
			const { status, body } = await couponApi.validate({
				...COUPON_API_REQUEST,
				coupon_code: COUPON_CODES.invalid,
			});

			expect(status).toBe(422);
			expect(body).toStrictEqual(refusedBody(COUPON_MESSAGES.invalid));
		});

		test("TC-COUPON-15 | Refuses an expired coupon", async ({ couponApi }) => {
			const { status, body } = await couponApi.validate({
				...COUPON_API_REQUEST,
				coupon_code: COUPON_CODES.expired,
			});

			expect(status).toBe(422);
			expect(body).toStrictEqual(refusedBody(COUPON_MESSAGES.expired));
		});

		test("TC-COUPON-16 | Expires a coupon at the end of its last day", async ({
			couponApi,
		}) => {
			const lastSecond = await couponApi.validate(
				COUPON_API_REQUEST,
				COUPON_EXPIRY.lastValidSecond,
			);
			const nextSecond = await couponApi.validate(
				COUPON_API_REQUEST,
				COUPON_EXPIRY.firstExpiredSecond,
			);

			expect(lastSecond.status).toBe(200);
			expect(lastSecond.body).toStrictEqual(COUPON_API_RESPONSE);
			expect(nextSecond.status).toBe(422);
			expect(nextSecond.body).toStrictEqual(
				refusedBody(COUPON_MESSAGES.expired),
			);
		});

		test("TC-COUPON-17 | Refuses a request with a missing field", async ({
			couponApi,
		}) => {
			for (const field of ["coupon_code", "cart_total", "user_id"]) {
				await test.step(`without ${field}`, async () => {
					const { status, body } = await couponApi.validate({
						...COUPON_API_REQUEST,
						[field]: undefined,
					});

					expect(status).toBe(400);
					expect(body).toStrictEqual(
						refusedBody(expect.stringContaining(field)),
					);
				});
			}
		});

		test("TC-COUPON-18 | Refuses a cart total of zero", async ({
			couponApi,
		}) => {
			const { status, body } = await couponApi.validate({
				...COUPON_API_REQUEST,
				cart_total: 0,
			});

			expect(status).toBe(400);
			expect(body).toStrictEqual(refusedBody(COUPON_MESSAGES.wrongTotal));
		});

		test("TC-COUPON-19 | Accepts the smallest cart total", async ({
			couponApi,
		}) => {
			const { status, body } = await couponApi.validate({
				...COUPON_API_REQUEST,
				cart_total: 0.01,
			});

			expect(status).toBe(200);
			expect(body).toStrictEqual({
				...COUPON_API_RESPONSE,
				discount: 0,
				final_amount: 0.01,
			});
		});

		test("TC-COUPON-20 | Refuses a negative cart total", async ({
			couponApi,
		}) => {
			const { status, body } = await couponApi.validate({
				...COUPON_API_REQUEST,
				cart_total: -1,
			});

			expect(status).toBe(400);
			expect(body).toStrictEqual(refusedBody(COUPON_MESSAGES.wrongTotal));
		});

		test("TC-COUPON-21 | Rounds the discount to the nearest cent", async ({
			couponApi,
		}) => {
			const { status, body } = await couponApi.validate({
				...COUPON_API_REQUEST,
				cart_total: 29.99,
			});

			expect(status).toBe(200);
			expect(body).toStrictEqual({
				...COUPON_API_RESPONSE,
				discount: 3,
				final_amount: 26.99,
			});
		});

		test("TC-COUPON-22 | Refuses a cart total sent as text", async ({
			couponApi,
		}) => {
			const { status, body } = await couponApi.validate({
				...COUPON_API_REQUEST,
				cart_total: "abc",
			});

			expect(status).toBe(400);
			expect(body).toStrictEqual(refusedBody(COUPON_MESSAGES.wrongTotal));
		});

		test("TC-COUPON-23 | Refuses script and SQL text as a code", async ({
			couponApi,
		}) => {
			for (const code of ["' OR 1=1 --", "<script>alert(1)</script>"]) {
				await test.step(code, async () => {
					const { status, body } = await couponApi.validate({
						...COUPON_API_REQUEST,
						coupon_code: code,
					});

					// The exact body also proves that no internal details leak
					expect(status).toBe(422);
					expect(body).toStrictEqual(refusedBody(COUPON_MESSAGES.invalid));
				});
			}
		});
	},
);

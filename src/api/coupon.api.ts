import { type APIRequestContext, test } from "@playwright/test";
import { logger } from "../../config/logging";

/** Client for the coupon MOCK API. SauceDemo has no coupon API. */
export class CouponApi {
	constructor(
		private readonly request: APIRequestContext,
		private readonly baseUrl: string,
	) {}

	/**
	 * Sends a validation request, and attaches it with its response as evidence.
	 * @param mockTime Sets the clock of the mock, to test coupon expiry.
	 */
	async validate(data: Record<string, unknown>, mockTime?: string) {
		logger.step(`POST coupon validation: ${JSON.stringify(data)}`);
		const response = await this.request.post(
			`${this.baseUrl}/api/v1/coupons/validate`,
			{ data, headers: mockTime ? { "x-mock-time": mockTime } : {} },
		);
		const result = { status: response.status(), body: await response.json() };

		await test.info().attach("coupon-mock-api-call", {
			body: JSON.stringify({ request: data, mockTime, ...result }, null, 2),
			contentType: "application/json",
		});
		return result;
	}
}

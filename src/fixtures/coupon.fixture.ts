import { test } from "@playwright/test";
import { CouponApi } from "../api/coupon.api";
import { startCouponMock } from "../mocks/coupon/coupon.server";
import { CouponPage } from "../pages/common";

type TestFixtures = {
	couponApi: CouponApi;
	couponPage: CouponPage;
};

type WorkerFixtures = {
	couponMockUrl: string;
};

/**
 * @description Starts the coupon MOCK only for tests that use it.
 * couponApi sends requests to its API. couponPage opens its page, and attaches
 * a screenshot of the final state as evidence.
 */
export const couponPage = test.extend<TestFixtures, WorkerFixtures>({
	couponMockUrl: [
		// eslint-disable-next-line no-empty-pattern
		async ({}, use) => {
			const mock = await startCouponMock();
			await use(mock.url);
			await mock.stop();
		},
		{ scope: "worker" },
	],
	couponApi: async ({ request, couponMockUrl }, use) => {
		await use(new CouponApi(request, couponMockUrl));
	},
	couponPage: async ({ page, couponMockUrl }, use) => {
		const couponPage = new CouponPage(page);
		await couponPage.navigate(couponMockUrl);
		await use(couponPage);
		await couponPage.takeScreenshot({ name: "coupon-mock-final-state" });
	},
});

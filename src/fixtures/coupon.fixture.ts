import { test } from "@playwright/test";
import { startCouponMock } from "../mocks/coupon/coupon.server";
import { CouponPage } from "../pages/common";

type TestFixtures = {
	couponPage: CouponPage;
};

type WorkerFixtures = {
	couponMockUrl: string;
};

/**
 * @description Starts the coupon MOCK only for tests that use it, opens its
 * page, and attaches a screenshot of the final state as evidence.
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
	couponPage: async ({ page, couponMockUrl }, use) => {
		const couponPage = new CouponPage(page);
		await couponPage.navigate(couponMockUrl);
		await use(couponPage);
		await couponPage.takeScreenshot({ name: "coupon-mock-final-state" });
	},
});

import type { Locator, Page } from "@playwright/test";
import { BasePage } from "../base/base";

/** The local coupon MOCK page. SauceDemo has no coupon feature. */
export class CouponPage extends BasePage {
	readonly message: Locator;
	readonly discount: Locator;
	readonly tax: Locator;
	readonly finalAmount: Locator;
	private readonly codeInput: Locator;
	private readonly applyButton: Locator;
	private readonly removeButton: Locator;

	constructor(page: Page) {
		super(page);
		this.message = page.locator('[data-test="coupon-message"]');
		this.discount = page.locator('[data-test="discount"]');
		this.tax = page.locator('[data-test="tax"]');
		this.finalAmount = page.locator('[data-test="final-amount"]');
		this.codeInput = page.locator('[data-test="coupon-code"]');
		this.applyButton = page.locator('[data-test="apply-coupon"]');
		this.removeButton = page.locator('[data-test="remove-coupon"]');
	}

	async applyCoupon(code: string): Promise<void> {
		await this.fill(this.codeInput, code, "coupon code");
		await this.click(this.applyButton, "Apply");
	}

	async removeCoupon(): Promise<void> {
		await this.click(this.removeButton, "Remove");
	}
}

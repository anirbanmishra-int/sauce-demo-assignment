import { expect, mergeTests } from "@playwright/test";
import { authPage } from "./auth.fixture";
import { couponPage } from "./coupon.fixture";
import { sauceDemoPage } from "./saucedemo.fixture";

const test = mergeTests(sauceDemoPage, authPage, couponPage);
export { test, expect };

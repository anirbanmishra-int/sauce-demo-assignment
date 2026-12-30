import { expect, mergeTests } from "@playwright/test";
import { authPage } from "./auth.fixture";
import { couponPage } from "./coupon.fixture";

const test = mergeTests(authPage, couponPage);
export { test, expect };

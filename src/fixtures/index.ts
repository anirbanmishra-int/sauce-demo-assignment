import { expect, mergeTests } from "@playwright/test";
import { authPage } from "./auth.fixture";
import { sauceDemoPage } from "./saucedemo.fixture";

const test = mergeTests(sauceDemoPage, authPage);
export { test, expect };

import "./loadEnv";
import { createEnvReader } from "./envReader";

const env = createEnvReader(process.env);

// UAT uses the UAT settings. Any other value uses the QA settings.
const ENV = env.text("ENV");
const prefix = ENV === "UAT" ? "UAT" : "QA";

export const config = {
	ENV,
	URL: env.url(`${prefix}_URL`),
	TIMEOUT: env.wholeNumber(`${prefix}_SPECIFIED_TIMEOUT`, 1),
	EXPECT_TIMEOUT: env.wholeNumber("EXPECT_TIMEOUT", 1),
	ACTION_TIMEOUT: env.wholeNumber("ACTION_TIMEOUT", 1),
	NAV_TIMEOUT: env.wholeNumber("NAV_TIMEOUT", 1),
	HEADLESS: env.flag("HEADLESS"),
	PARALLEL: env.flag("PARALLEL"),
	WORKERS: env.wholeNumber("WORKERS", 1),
	RETRY: env.wholeNumber("RETRY", 0),
	IS_LOCAL: env.flag("IS_LOCAL"),
	SAUCE_PASSWORD: env.text("SAUCE_PASSWORD"),
	CRYPTO_SECRET: env.text("CRYPTO_SECRET", 32),
};

env.throwIfInvalid();

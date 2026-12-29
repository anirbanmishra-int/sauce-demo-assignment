import type { IConfig } from "../../types";

export const UATConfig: IConfig = {
	URL: process.env.UAT_URL
		? String(process.env.UAT_URL)
		: "https://www.saucedemo.com",
	TIMEOUT: process.env.UAT_SPECIFIED_TIMEOUT
		? Number(process.env.UAT_SPECIFIED_TIMEOUT)
		: 60000,
};

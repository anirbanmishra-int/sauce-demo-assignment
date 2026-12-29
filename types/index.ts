export type IUserCredentials = {
	[key: string]: {
		username: string;
		password: string;
		mfaSecret?: string;
		name: string;
	};
};
export type IConfig = {
	URL: string;
	TIMEOUT: number;
};

export type IScreenshotOptions = {
	name?: string;
	fullPage?: boolean;
};

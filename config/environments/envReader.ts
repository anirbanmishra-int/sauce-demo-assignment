/**
 * Reads settings from the environment. It collects every problem, so that one
 * run reports all of them. Messages never include values, to protect secrets.
 */
export function createEnvReader(env: NodeJS.ProcessEnv) {
	const problems: string[] = [];

	const read = <T>(
		name: string,
		rule: string,
		parse: (value: string) => T | undefined,
		fallback: T,
	): T => {
		const value = env[name]?.trim();
		const parsed = value ? parse(value) : undefined;
		if (parsed !== undefined) return parsed;
		problems.push(
			`${name} ${value ? "must be" : "is missing. It must be"} ${rule}`,
		);
		return fallback;
	};

	return {
		text: (name: string, minLength = 1): string =>
			read(
				name,
				minLength > 1 ? `at least ${minLength} characters` : "set",
				(value) => (value.length >= minLength ? value : undefined),
				"",
			),

		flag: (name: string): boolean =>
			read(
				name,
				"true or false",
				(value) =>
					({ true: true, "1": true, false: false, "0": false })[
						value.toLowerCase()
					],
				false,
			),

		wholeNumber: (name: string, min: number): number =>
			read(
				name,
				`a whole number, ${min} or more`,
				(value) =>
					/^\d+$/.test(value) && Number(value) >= min
						? Number(value)
						: undefined,
				min,
			),

		/** Returns the address without a slash at the end. */
		url: (name: string): string =>
			read(
				name,
				"a web address starting with http:// or https://",
				(value) =>
					/^https?:\/\//.test(value) && URL.canParse(value)
						? value.replace(/\/+$/, "")
						: undefined,
				"",
			),

		throwIfInvalid: (): void => {
			if (problems.length === 0) return;
			throw new Error(
				[
					"The environment settings are not valid:",
					...problems.map((problem) => `  - ${problem}`),
					"Fix them in .env, or in the GitHub variables and secrets. See .env.sample.",
				].join("\n"),
			);
		},
	};
}

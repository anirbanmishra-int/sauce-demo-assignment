// Prints a Markdown summary of the last test run, for the GitHub run page.
import console from "node:console";
import { existsSync, readFileSync } from "node:fs";

const file = "test-results/results.json";

const testsIn = (suite) => [
	...(suite.suites ?? []).flatMap(testsIn),
	...(suite.specs ?? []).flatMap((spec) =>
		spec.tests.map((test) => ({
			title: spec.title,
			project: test.projectName,
			status: test.status,
		})),
	),
];

if (existsSync(file)) {
	const { suites } = JSON.parse(readFileSync(file, "utf8"));
	// Setup and teardown steps are not test cases
	const tests = suites
		.flatMap(testsIn)
		.filter(({ project }) => !/^(setup|cleanup)/.test(project));
	const withStatus = (status) => tests.filter((t) => t.status === status);
	const failed = withStatus("unexpected");

	console.log("| Executed | Passed | Failed | Flaky | Skipped |");
	console.log("| --- | --- | --- | --- | --- |");
	console.log(
		`| ${tests.length - withStatus("skipped").length} | ${withStatus("expected").length} | ${failed.length} | ${withStatus("flaky").length} | ${withStatus("skipped").length} |`,
	);
	if (failed.length) {
		console.log("\n**Failed tests**\n");
		for (const { title } of failed) console.log(`- ${title}`);
	}
	console.log("\nCoupon tests run against a local mock, not the real site.");
} else {
	console.log("No test results were found. Check the log of the test step.");
}

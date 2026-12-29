# Code review checklist

For people and AI agents, before asking for a commit. The reasons are in [coding-style.md](../guides/coding-style.md).

## Must pass

- [ ] `npm run typecheck` passes.
- [ ] `npm run lint` passes. It rewrites files, so check what changed.
- [ ] Affected tests were run, and the real results are shown.
- [ ] No secrets, `.env` content or logged passwords.
- [ ] No assertion was loosened or skipped to get a pass.
- [ ] The user approved the change and the commit.

## Tests

- [ ] The title is `TC number | Test case name`, and the number is not used by another test.
- [ ] The test fails when the feature is broken.
- [ ] Every web-first assertion has `await` and a matcher.
- [ ] It passes alone and does not depend on another test.
- [ ] The expected result comes from a requirement or `docs/site-notes.md`.
- [ ] It has a suite tag and an area tag, chosen with [test-suites.md](../guides/test-suites.md).
- [ ] Tests that use a mock are tagged `@mock`.

## Locators and waits

- [ ] `data-test` first, then role or text. No XPath or styling classes.
- [ ] Locators are only in page objects, each defined once.
- [ ] Items are not picked by position, unless order is being tested.
- [ ] No fixed waits, `networkidle` or `force: true`.

## Structure

- [ ] Code is in the right folder ([architecture.md](../guides/architecture.md)).
- [ ] No duplicate of an existing method, fixture or constant.
- [ ] No hard-coded URLs or test data in specs.
- [ ] No unused or commented-out code.
- [ ] The change does only what was asked.

## Documents

- [ ] New site behaviour is in `docs/site-notes.md`.
- [ ] Guides still match the code.

## Review comments

- **Must fix:** wrong result, false pass, flaky test or exposed secret
- **Should fix:** harder to maintain
- **Optional:** personal preference

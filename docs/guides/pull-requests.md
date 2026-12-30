# Pull requests

How to raise, review and merge a pull request (PR). For branches and commits, see [git-workflow.md](git-workflow.md).

## Before you raise it

- The branch contains one change, and is up to date with `main`.
- The [code review checklist](../qa/code-review-checklist.md) is done.
- You have read your own diff.

If it is not ready for review, open it as a draft.

## Title

Use the commit format: `[TYPE]: what changes`.

- Good: `[TEST]: add cart removal tests`
- Avoid: `updates`, `fix tests`, `final changes`

## Description

GitHub fills in the form from `.github/pull_request_template.md`. Complete every section, and write "None" if one does not apply.

| Section      | What to write                                                 |
| ------------ | ------------------------------------------------------------- |
| Summary      | What changes and why, in one to three sentences               |
| Changes      | The main changes, as a short list                             |
| Test cases   | `TC number \| Test case name` for each test added or changed  |
| Test results | Commands you ran and their real results, including failures   |
| Evidence     | Screenshots or report links, with no private data             |
| Known issues | Site defects, failing tests, mocks used, or anything not done |

### Example

This example shows the format only. It is not a real result.

```markdown
## Summary

Adds tests for removing products from the cart, which had no automated cover.

## Changes

- Added `CartPage` with a `removeProduct` action
- Added two cart tests

## Test cases

- TC-CART-02 | Removes a product from the cart
- TC-CART-04 | Removes one of several products

## Test results

- `npm run typecheck`: passed
- `npx playwright test --grep "@cart" --reporter=list`: 2 passed, 0 failed

## Evidence

Screenshot of the cart after removal

## Known issues

None
```

## Review

- The reviewer uses the [code review checklist](../qa/code-review-checklist.md) and marks each comment as must fix, should fix or optional.
- The author answers every comment, with a change or a reason.
- If you work alone, review your own diff on GitHub before merging.

## Merge

Merge only when:

- Every "must fix" comment is resolved.
- Type check, lint and the affected tests pass. A failure is acceptable only for a reported site defect tagged `@known-defect`.
- There are no conflicts with `main`.

Use **Squash and merge**, so each PR becomes one commit on `main`. Keep the PR title as the commit message, then delete the branch.

GitHub checks every PR automatically: type check, lint, and the smoke and mock tests. Wait for "Pull request check" to pass. See the [pipeline guide](pipeline.md).

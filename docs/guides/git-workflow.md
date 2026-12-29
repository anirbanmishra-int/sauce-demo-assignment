# Git workflow

**Never commit or push directly to `main`.** Every change goes through a branch and a pull request, including documents and one-line fixes. This applies to people and AI agents.

## Steps

1. Update `main`: `git switch main`, then `git pull`.
2. Create a branch: `git switch -c test/cart-removal`.
3. Make one focused change, and follow the [code review checklist](../qa/code-review-checklist.md).
4. Commit, and push the branch: `git push -u origin test/cart-removal`.
5. Open a [pull request](pull-requests.md) into `main`.
6. After it is merged, delete the branch and update `main`.

AI agents must ask the user before each commit, push, pull request and merge. Approval for one does not cover the next.

## Naming rules

Branches, commits and pull requests use the same types:

| Commit type | Branch      | Use it for                          |
| ----------- | ----------- | ----------------------------------- |
| `FEAT`      | `feat/`     | New framework feature               |
| `FIX`       | `fix/`      | Fixing a test or framework bug      |
| `TEST`      | `test/`     | New or changed tests                |
| `DOCS`      | `docs/`     | Documents only                      |
| `REFACTOR`  | `refactor/` | Tidying with no change in behaviour |
| `STYLE`     | `style/`    | Formatting only                     |
| `PERF`      | `perf/`     | Making something faster             |
| `BUILD`     | `build/`    | Build or tooling                    |
| `CI`        | `ci/`       | GitHub Actions                      |
| `DEPS`      | `deps/`     | Package updates                     |
| `CHORE`     | `chore/`    | Other maintenance                   |
| `REVERT`    | `revert/`   | Undoing an earlier change           |

### Branch

`<type>/<short-description>`

- Lower case, with hyphens between words. Aim for two to five words.
- Put a ticket number first, if there is one: `fix/abc-123-login-timeout`.
- Good: `test/cart-removal`. Avoid: `anirban-changes`, `new-branch`, `test2`.

### Commit

`[TYPE]: subject`

- Type in capitals and square brackets, then a colon and a space.
- Start the subject with a verb: add, fix, update, remove.
- Keep it under about 70 characters, with no full stop.
- Good: `[TEST]: add cart removal tests`. Avoid: `updated tests`, `[WIP]: changes`.

### Pull request

The title uses the commit format, because it becomes the commit on `main`.

## What is checked for you

| Check                                    | Where                     | Result                     |
| ---------------------------------------- | ------------------------- | -------------------------- |
| Commit type and `[TYPE]: subject` format | `.husky/commit-msg`       | Commit refused             |
| Lint errors                              | `.husky/pre-commit`       | Commit refused             |
| Formatting                               | `.husky/pre-commit`       | File fixed, but not staged |
| Changes to `main` without a pull request | GitHub repository ruleset | Push refused               |

Branch names, subject wording and the type check are not checked, so check them yourself.

Because the hook fixes formatting without staging it, run `npm run lint` and `git add` before you commit. Run `git status` afterwards.

If the hooks do not run, `npm install` sets them up.

## Do not

- Force-push to `main`, or rewrite commits that others already use.
- Skip the hooks with `--no-verify`.
- Commit `.env`, saved sessions, logs or generated reports.
- Mix unrelated changes in one branch.

## If you are on `main` by mistake

If you have not committed, run `git switch -c <branch>`. Your changes come with you.

If you have committed but not pushed, create a branch from there with `git switch -c <branch>` and open the pull request from it. Ask before resetting `main`.

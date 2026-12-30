# Playwright Framework (playwright-fmwrk)

A robust Playwright-based testing framework for web application automation and end-to-end testing, designed for learning and professional use.

## Description

This framework provides a structured approach to writing and executing Playwright tests with support for multiple environments, comprehensive logging, and advanced reporting capabilities. It targets the [SauceDemo](https://www.saucedemo.com) e-commerce application.

## Features

- **Multi-Environment Support**: Configure tests for QA, UAT, and production environments
- **Parallel Execution**: Run tests in parallel across multiple workers
- **Comprehensive Reporting**: Integrated with Allure, Ortoni, and custom HTML reports
- **Logging**: Winston-based logging with test execution tracking
- **TypeScript Support**: Full TypeScript configuration with type checking
- **Page Object Model**: Organized page objects and fixtures for maintainable tests
- **CI/CD Ready**: Configured for continuous integration with retry mechanisms

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd playwright-framework
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables (required):
   Copy `.env.sample` to `.env` and fill it in. `CRYPTO_SECRET` must be at least 32 characters.

## Usage

### Running Tests

Run all tests:

```bash
npm test
```

Run tests in specific environment:

```bash
npm run test:dev      # Development
npm run test:staging  # Staging
npm run test:prod     # Production
```

Run tests in headed mode (visible browser):

```bash
npm run test:headed
```

Debug tests:

```bash
npm run test:debug
```

Run tests with UI mode:

```bash
npm run test:ui
```

Run tests with specific tags:

```bash
npm run test:tag "@tagname"
```

### Test Suites

- **Coupon Tests** (`src/tests/coupon`, tag `@coupon`): page and API checks against a local mock, because SauceDemo has no coupon feature

## Configuration

### Environment Configuration

Configure test environments in `config/environments/`:

- `index.ts`: builds the `config` object and stops the run if a setting is missing or wrong
- `envReader.ts`: the checks for each type of setting
- `loadEnv.ts`: loads `.env`

### Playwright Configuration

Main configuration in `playwright.config.ts`:

- Test directory: `./src/tests`
- Browsers: Chromium (configurable)
- Parallel execution settings
- Screenshot and video capture options

## Reporting

### View Reports

HTML Report:

```bash
npm run report:html
```

Allure Report:

```bash
npm run report:allure
```

Ortoni Report:

```bash
npm run report:ortoni
```

## Development

### Code Quality

Type checking:

```bash
npm run typecheck
```

Linting and formatting:

```bash
npm run lint
```

Clean build artifacts:

```bash
npm run clean
```

### Pre-commit Hooks

The project uses Husky for pre-commit hooks to ensure code quality.

## Project Structure

```
├── config/                 # Configuration files
│   ├── environments/       # Environment-specific configs
│   ├── logging/           # Logging setup
│   └── report/            # Report configurations
├── src/
│   ├── constants/         # Test constants
│   ├── fixtures/          # Test fixtures
│   ├── pages/             # Page object models
│   ├── tests/             # Test files
│   └── utils/             # Utility functions
├── reporters/             # Custom reporters
├── scripts/               # Build and utility scripts
└── types/                 # TypeScript type definitions
```

## Contributing

### Commit Message Convention

This project follows [Conventional Commits](https://www.conventionalcommits.org/) specification:

| Type       | Meaning                                             |
| ---------- | --------------------------------------------------- |
| `FEAT`     | New feature added                                   |
| `FIX`      | Bug fix                                             |
| `PERF`     | Performance improvement                             |
| `DOCS`     | Documentation only changes                          |
| `STYLE`    | Formatting and style (no functional change)         |
| `REFACTOR` | Code changes without adding features or fixing bugs |
| `TEST`     | Adding or updating tests                            |
| `BUILD`    | Build or tooling related                            |
| `CI`       | CI configuration changes                            |
| `CHORE`    | Misc maintenance tasks                              |
| `DEPS`     | Dependency updates                                  |

Before committing, run:

```bash
npm run commit
```

## Environment Variables

Copy `.env.sample` to `.env`. The sample explains every setting, including the time limits. See also [Test environments](docs/qa/test-environments.md).

## Biome (All in one - linter and prettier) Configuration (Removed from Project)

```JSON
{
	"$schema": "https://biomejs.dev/schemas/2.3.8/schema.json",
	"vcs": {
		"enabled": true,
		"clientKind": "git",
		"useIgnoreFile": true
	},
	"files": {
		"ignoreUnknown": false
	},
	"formatter": {
		"enabled": true,
		"formatWithErrors": false,
		"attributePosition": "auto",
		"indentStyle": "tab",
		"indentWidth": 2,
		"lineWidth": 80,
		"lineEnding": "lf"
	},
	"linter": {
		"enabled": true,
		"rules": {
			"recommended": true
		}
	},
	"javascript": {
		"formatter": {
			"quoteStyle": "double"
		}
	},
	"assist": {
		"enabled": true,
		"actions": {
			"source": {
				"organizeImports": "on"
			}
		}
	},
	"json": {
		"formatter": {
			"trailingCommas": "none"
		}
	}
}
```

## Best Practices

- Always define `actionTimeout` and `navigationTimeout` explicitly — they fall back to `timeout` if unset, which can mask slow actions.
- Use **env vars in CI** to set stricter timeouts and catch flaky tests early.
- Avoid `waitForTimeout()` in production tests — prefer `waitForSelector`, `waitForResponse`, or `waitForLoadState`.
- Use `test.setTimeout()` only for known slow tests like file uploads or report generation.

## [Github CLI Manual](https://cli.github.com/manual/gh_variable_set)

Very Helpful for secret,variable handling

## Author

**Anirban Mishra**  
Email: anirbanmishra7005@gmail.com

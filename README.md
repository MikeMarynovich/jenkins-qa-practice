# Jenkins QA Practice

Personal practice project: writing automated UI tests for [Jenkins](https://www.jenkins.io/) with **Playwright + TypeScript**.

The work is driven by user stories. Each user story is a GitHub issue in this repository. I pick a story, break it into test cases, and automate them one by one.

The user stories and the test case templates are based on the training project [RedRoverSchool/JenkinsQA_TS_2026_fall](https://github.com/RedRoverSchool/JenkinsQA_TS_2026_fall).

## Tech stack

- Playwright (`@playwright/test`), Chromium
- TypeScript (ESM)
- `dotenv` for local configuration
- `@faker-js/faker` for test data
- `@axe-core/playwright` for accessibility checks

## Prerequisites

- Node.js 20 or newer (npm comes with it)
- A running Jenkins instance, version 2.580.1 LTS
- Java to run Jenkins (the training project uses Java 25)
- Chrome or Chromium (installed by Playwright, see below)

## Getting started

1. Clone the repository.

   ```bash
   git clone https://github.com/MikeMarynovich/jenkins-qa-practice.git
   cd jenkins-qa-practice
   ```

2. Create your local config from the example.

   ```bash
   cp .env_example .env
   ```

   | Variable         | Description                                                     |
   | ---------------- | --------------------------------------------------------------- |
   | `LOCAL_HOST`     | Jenkins host, usually `localhost`                               |
   | `LOCAL_PORT`     | Jenkins port, usually `8080`                                    |
   | `LOCAL_USERNAME` | Jenkins admin user                                              |
   | `LOCAL_PASSWORD` | Password of that user                                           |
   | `API_TOKEN`      | API token of that user (Jenkins > user menu > Security > API Token) |

   `.env` is in `.gitignore`. Never commit it.

3. Install dependencies and the browser.

   ```bash
   npm ci
   npx playwright install chromium
   ```

4. Start Jenkins on the host and port from `.env`, then log in once and create the admin user and API token.

5. Run the tests.

   ```bash
   npm test                    # all tests, headless
   npx playwright test --ui    # interactive UI mode
   npx playwright show-report  # open the last HTML report
   ```

## Scripts

| Command           | What it does                                          |
| ----------------- | ----------------------------------------------------- |
| `npm test`        | Runs all Playwright tests                             |
| `npm run test:ci` | Runs all tests except those tagged `@a11y`            |
| `npm run build`   | Type-checks and compiles the project (`tsc` + `tsc-alias`) |

## Project structure

```
.
├── .github/
│   └── ISSUE_TEMPLATE/     # templates for test case (TC), error (ER) and refactoring (RF) issues
├── tests/                  # spec files (Playwright testDir)
│   └── testData/           # test data used by the specs
├── helpers/
│   └── cleanData.ts        # resets Jenkins before every test
├── base.ts                 # custom `test` fixture: cleans data, opens the dashboard
├── global-setup.ts         # logs in once and saves the session to .auth/
├── playwright.config.ts
├── tsconfig.json
├── .env_example
└── package.json
```

> **Warning:** `cleanData` deletes all jobs, views, users (except the one in `LOCAL_USERNAME`) and nodes in the Jenkins instance before each test. Run the tests only against a Jenkins instance that you can safely wipe.

## How the work is organised

- **User stories** are issues labelled `US` and `EP_XX <epic name>`. Titles look like `US_01.001 | New Item > Create a new item`. Each one has a description and acceptance criteria.
- **Project board** columns: `User Stories` > `Todo` > `In Progress` > `Done`.
- **Test cases** are sub-issues of a user story, created from a template (see below).

### Issue templates

Open any user story and use **Create sub-issue**, or go to **Issues > New issue**.

| Template             | Label | Use it for                                                           |
| -------------------- | ----- | -------------------------------------------------------------------- |
| Create Test Case     | `TC`  | A new test case for a user story. Title: `TC_XX.YYY.ZZ \| Epic > Story > Case` |
| Create ER Test Case  | `ER`  | Fixing an error or a flaky/incorrect test                            |
| Create RF Test Case  | `RF`  | Refactoring an existing test (for example, converting it to POM)     |

IDs follow the pattern `XX.YYY.ZZ`: epic, user story, test case. For example, `TC_01.001.02` is test case 2 of user story `US_01.001`.

## Coding conventions

- File names use camelCase and are named after the user story, for example `createNewItem.spec.ts`.
- One `describe` block per user story, named exactly like the story.
- One `test` per test case, named exactly like the test case.

```ts
import { test, expect } from "../base";

test.describe("US_01.001 | New Item > Create a new item", () => {
	test("TC_01.001.01 | Verify page load", async ({ page }) => {
		// ...
	});
});
```

- Import `test` and `expect` from `base.ts`, not from `@playwright/test`, so that the data cleanup runs before each test.
- Use Page Object Model for page logic once a test is stable.

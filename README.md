# Playwright Coding

A learning project for end-to-end testing with Playwright and TypeScript.

## Project Overview

This project contains automated tests using Playwright Test Framework to verify web application functionality.

## Features

- **TypeScript Support**: Tests written in TypeScript for type safety
- **E2E Testing**: End-to-end tests using Playwright
- **Headed Mode**: Support for headed and headless test execution
- **HTML Reporting**: Visual test reports with detailed logs

## Installation

```bash
npm install
```

## Running Tests

### Run all tests
```bash
npx playwright test
```

### Run specific test file
```bash
npx playwright test tests/01_Basics/First.spec.ts
```

### Run tests in headed mode
```bash
npx playwright test tests/01_Basics/First.spec.ts --headed
```

### Run tests in UI mode
```bash
npx playwright test --ui
```

### View test report
```bash
npx playwright show-report
```

## Project Structure

```
.
├── tests/
│   └── 01_Basics/
│       └── First.spec.ts
├── playwright.config.ts
├── package.json
└── README.md
```

## Test Cases

### First Test - Verify Page Title
- **File**: `tests/01_Basics/First.spec.ts`
- **Description**: Verifies that the VWO application login page has the correct title
- **Expected**: Page title should be "Login - VWO"

## Technologies Used

- **Playwright**: End-to-end testing framework
- **TypeScript**: Programming language
- **Node.js**: Runtime environment

## Browser Support

Tests run on the following browsers:
- Chromium (default)
- Firefox (configurable)
- WebKit (configurable)

## License

ISC

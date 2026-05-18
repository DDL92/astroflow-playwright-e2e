# Astroflow Playwright E2E Framework

End-to-end automation framework built with Playwright + TypeScript.

## Tech Stack

- Playwright
- TypeScript
- Page Object Model
- AAA Pattern
- Cross-browser execution
- HTML reports
- Screenshots, videos, and traces on failure

## Test Coverage

This project validates the Astroflow main user journey:

- Home page loads
- Navigation through main sections
- Capabilities page
- Use Cases page
- Facilities page
- Documentation page
- Quote request flow
- Quote form validation and submission

## Run Tests

```bash
npm install
npx playwright install
npm test
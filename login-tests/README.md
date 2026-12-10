# Login Tests

Playwright + TypeScript tests for the login flow of [Swag Labs (SauceDemo)](https://www.saucedemo.com), a public demo store built by Sauce Labs for practicing test automation.

**Status:** in progress

## Scenarios (Upon Completion)
- [ ] Valid user logs in and lands on the products page
- [ ] Locked-out user sees the locked-out error message
- [ ] Wrong password shows an error
- [ ] Empty username shows a "required" error
- [ ] Empty password shows a "required" error

## Not covered (yet)
- Logout, checkout, and the rest of the store
- Cross-browser runs (Chromium only for now)

## Run it
Requires Node.js.

```bash
npm ci
npx playwright install
npx playwright test
npx playwright show-report
```

## Project structure
- `tests/`: test files
- `playwright.config.ts`: Playwright configuration

## Notes
SauceDemo publishes its demo usernames and password on its login page. They're kept in one place in the code, not repeated across tests.
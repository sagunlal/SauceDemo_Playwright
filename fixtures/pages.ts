// Import Playwright's base "test" and rename it to "base"
// so we can extend it with our own fixtures.
import { test as base } from "@playwright/test";

// Import the page classes. Each one builds its own locators internally,
// so the fixture only needs to pass in "page".
import { LoginPage } from "../PageService/LoginPage";

// Tells TypeScript which custom fixtures exist and their types.
// This gives you autocomplete for loginPage and dashboardPage in tests.
type Pages = {
  loginPage: LoginPage;
};

// base.extend<Pages> adds our fixtures on top of Playwright's built-in ones
// (page, context, browser, request, etc.).
export const test = base.extend<Pages>({
  // Fixture name = the parameter name you destructure in a test:
  // test('...', async ({ loginPage }) => { ... })
  loginPage: async ({ page }, use) => {
    // Setup: create a new LoginPage for this test, using its own browser tab.
    // use() hands the object to the test. Anything after use() runs as teardown.
    await use(new LoginPage(page));
  },
});

// Re-export expect so tests can import both from this one file:
// import { test, expect } from '../fixtures/pages';
export { expect } from "@playwright/test";

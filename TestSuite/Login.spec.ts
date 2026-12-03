// Import "test" from our fixtures file so loginPage and dashboardPage are available.
import { test, expect } from "../fixtures/pages";

// Group related tests together. Each test gets a fresh browser context.
test.describe("Login feature", () => {
  // Runs before every test in this describe block.
  // Keeps navigation out of the individual tests.
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test("page shows all login elements", async ({ loginPage }) => {
    // Using raw locators directly for simple visibility checks.
    await loginPage.areLoginElementsPresent();
  });

  test("valid credentials open the dashboard", async ({ loginPage }) => {
    await loginPage.enterUsername("standard_user");
    await loginPage.enterPassword("secret_sauce");
    await loginPage.clickLoginButton();

    // Also verify the URL changed. Adjust th path to match your app.
    await expect(loginPage.page).toHaveURL(/inventory/);
  });
});

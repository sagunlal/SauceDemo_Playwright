import { type Page } from "@playwright/test";

export const LoginPageObject = (page: Page) => ({
  UsernameInputXpath: page.locator('//input[@data-test="username"]'),
  PasswordInputXpath: page.locator('//input[@data-test="password"]'),
  LoginButtonXpath: page.locator('//input[@data-test="login-button"]'),
  ErrorMessageXpath: page.locator(
    '//div[contains(@class, "error-message-container")]/h3',
  ),
});

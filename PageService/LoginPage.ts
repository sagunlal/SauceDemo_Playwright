import { type Page, expect } from "@playwright/test";
import { LoginPageObject } from "../PageObject/LoginPageObject";

export class LoginPage {
  readonly loginPageObject: ReturnType<typeof LoginPageObject>;

  constructor(readonly page: Page) {
    this.loginPageObject = LoginPageObject(page);
  }

  // Navigate to the login page
  async goto() {
    await this.page.goto("/");
  }

  // check if page is loaded by checking the title
  async isPageLoaded() {
    await expect(this.page).toHaveTitle("Swag Labs");
  }

  // check if login elements are present on the page
  async areLoginElementsPresent() {
    await expect(this.loginPageObject.UsernameInputXpath).toBeVisible();
    await expect(this.loginPageObject.PasswordInputXpath).toBeVisible();
    await expect(this.loginPageObject.LoginButtonXpath).toBeVisible();
  }

  // Enter username field
  async enterUsername(username: string) {
    await this.loginPageObject.UsernameInputXpath.fill(username);
  }

  // Enter password field
  async enterPassword(password: string) {
    await this.loginPageObject.PasswordInputXpath.fill(password);
  }

  // Click on login button
  async clickLoginButton() {
    await this.loginPageObject.LoginButtonXpath.click();
  }

  // Get error message text
  async getErrorMessageText() {
    return await this.loginPageObject.ErrorMessageXpath.textContent();
  }
}

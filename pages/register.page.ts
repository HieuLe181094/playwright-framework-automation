import {type Page, type Locator} from '@playwright/test';
import {BasePage} from "./base.page";

export class RegisterPage extends BasePage {

    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly confirmPasswordInput: Locator;
    readonly registerButton: Locator;
    readonly errorMessage: Locator;


    constructor(page: Page) {
        super(page);

        this.usernameInput = page.locator('#username');
        this.passwordInput = page.locator('#password');
        this.confirmPasswordInput = page.locator('#confirmPassword');
        this.registerButton =  page.getByRole('button', {name: 'Register'});
        this.errorMessage = page.locator('#flash');
    }

    async goto(): Promise<void> {
        await this.navigate('https://practice.expandtesting.com/register');
    }

    async register(username: string, password: string, confirmPassword: string): Promise<void> {
        await this.fill(this.usernameInput, username);
        await this.fill(this.passwordInput, password);
        await this.fill(this.confirmPasswordInput, confirmPassword);
        await this.click(this.registerButton);
    }

    async getErrorMessageText(): Promise<string | null> {
        return await this.getText(this.errorMessage);
    }

}
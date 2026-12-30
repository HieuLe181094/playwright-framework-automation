import {type Page, type Locator} from '@playwright/test';
import {BasePage} from "./base.page";

export class LoginPage extends BasePage {

    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly message: Locator;

    constructor(page: Page) {
        super(page);

        this.usernameInput = page.locator('#username');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.getByRole('button', {name: 'Login'});
        this.message = page.locator('#flash');
    }

    async goto(): Promise<void> {
        await this.navigate('https://the-internet.herokuapp.com/login');
    }

    async login(username: string, password: string): Promise<void> {
        await this.fill(this.usernameInput, username);
        await this.fill(this.passwordInput, password);
        await this.click(this.loginButton);
    }

    async isLoginButtonVisible(): Promise<boolean> {
        return this.isVisible(this.loginButton);
    }
}
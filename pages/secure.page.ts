import {type Page, type Locator} from "@playwright/test";
import {BasePage} from "./base.page";

export class SecurePage extends BasePage {

    readonly heading: Locator;
    readonly message: Locator;
    readonly logoutButton: Locator;

    constructor(page: Page) {
        super(page);

        this.heading = page.getByRole('heading', {
            name: 'Secure Area',
            exact: true
        });
        this.message = page.locator('#flash');
        this.logoutButton = page.getByRole('link', {name: 'Logout'});

    }

    async logout(): Promise<void>{
        await this.click(this.logoutButton);
    }



}
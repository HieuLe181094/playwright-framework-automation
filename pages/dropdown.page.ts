import {type Page, type Locator} from "@playwright/test";
import {BasePage} from "./base.page";

export class DropdownPage extends BasePage {
    readonly dropdown: Locator;
    readonly selectedOption: Locator;

    constructor(page: Page) {
        super(page);

        this.dropdown = page.locator('div #dropdown');
        this.selectedOption = this.dropdown.locator('option:checked');
    }

    async goto(): Promise<void> {
        await this.navigate('https://the-internet.herokuapp.com/dropdown');
    }

    async selectDropdownOption(value: string): Promise<void> {
        await this.dropdown.selectOption(value);
    }

}
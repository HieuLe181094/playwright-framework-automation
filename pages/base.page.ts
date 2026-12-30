import {type Page, type Locator } from '@playwright/test';

export class BasePage {
    protected readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigate(url: string): Promise<void> {
        await this.page.goto(url);
    }

    async click(locator: Locator): Promise<void> {
        await locator.click();
    }

    async fill(locator: Locator, value: string): Promise<void> {
        await locator.fill(value);
    }

    async getText(locator: Locator): Promise<string | null> {
        return  locator.textContent();
    }

    async isVisible(locator: Locator): Promise<boolean> {
        return await locator.isVisible();
    }

    async selectOption(locator: Locator, value: string): Promise<void> {
        await locator.selectOption(value);
    }

    async waitForURL(url: string): Promise<void> {
        await this.page.waitForURL(url);
    }

}
import {type Page, type Locator} from "@playwright/test";
import {BasePage} from "./base.page";

export class CustomDropdownPage extends BasePage {
    // Khai báo custom dropdown
    readonly selectValueDropdown: Locator;
    readonly selectOneDropdown: Locator;
    readonly oldStyleSelect: Locator;
    readonly multiSelectInput: Locator;
    readonly standardMultiSelect: Locator;

    // Khai báo locator sau khi đã selected
    readonly selectedValueOption: Locator;
    readonly selectedOneOption: Locator;
    readonly oldStyleSelectedOption: Locator;
    readonly mutiSelectedOptions: Locator;
    readonly standardMultiSelectedOption: Locator;

    // Khai báo locator cho option
    readonly group10Option1: Locator;
    readonly msOption: Locator;
    readonly blueOption: Locator;
    readonly greenOption: Locator;

    constructor(page: Page) {
        super(page);

        this.selectValueDropdown = page.locator('#withOptGroup');
        this.selectOneDropdown = page.locator('#selectOne');
        this.oldStyleSelect = page.locator('#oldSelectMenu');
        this.multiSelectInput = page.locator('#react-select-4-input');
        this.standardMultiSelect = page.locator('#cars');

        this.selectedValueOption = this.selectValueDropdown.locator('[class*="singleValue"]');
        this.selectedOneOption = this.selectOneDropdown.locator('[class*="singleValue"]');
        this.oldStyleSelectedOption = this.oldStyleSelect.locator('option:checked');
        const multiSelectContainer = page
            .locator('[class$="-container"]')
            .filter({ has: this.multiSelectInput });

        this.mutiSelectedOptions = multiSelectContainer.locator('[class*="multiValue"]');
        this.standardMultiSelectedOption = this.standardMultiSelect.locator('option:checked');

        this.group10Option1 = this.page.getByText('Group 1, option 1', {exact: true});
        this.msOption = page.getByText('Ms.', {exact: true});
        this.blueOption = page
            .getByRole('listbox')
            .getByRole('option', { name: 'Blue', exact: true });
        this.greenOption = page
            .getByRole('listbox')
            .getByRole('option', { name: 'Green', exact: true });
    }

    async goto(): Promise<void> {
        await this.navigate('https://demoqa.com/select-menu');
    }

    // Old Style Select Menu
    // Standard multi select (khi chọn một option).
    async selectNativeOption(locator: Locator, value: string): Promise<void> {
        await locator.selectOption(value)
    }

    // Open dropdown
    async openDropdown(locator: Locator): Promise<void> {
        await locator.click();
    }

    async selectCustomOption(locator: Locator): Promise<void> {
        await locator.click();
    }

    // Multiselect dropdown (React Select)
    async selectMultipleOptions(options: Locator[]): Promise<void> {
        for (const option of options) {
            await option.click({timeout: 10000});
        }
    }

    // Standard Multiselect dropdown
    async selectMultipleNativeOption(locator: Locator, values: string[]): Promise<void> {
        await locator.selectOption(values);
    }




}
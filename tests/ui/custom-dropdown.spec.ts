import {test, expect} from "../../fixtures/pages.fixture";

test.describe('Custom Dropdown Test', () => {

    test.beforeEach(async ({customDropdownPage}) => {
        await customDropdownPage.goto();
    });

    test.afterEach(async ({page}, testInfo) => {
        console.log(`Test: ${testInfo.title}`);
        console.log(`Final URL: ${page.url()}`);
        console.log(`Status: ${testInfo.status}`);
    })

    test('TC_12 - Verify select option from custom dropdown', async ({
        customDropdownPage}) => {

        // Mở dropdown
       await customDropdownPage.openDropdown(customDropdownPage.selectValueDropdown);

       // Chọn option
        await customDropdownPage.selectCustomOption(customDropdownPage.group10Option1);

        // Verify
        await expect(customDropdownPage.selectedValueOption).toHaveText('Group 1, option 1');
    })

    test('TC_13 - Verify select title from Select One dropdown ', async ({
        customDropdownPage}) => {

        await customDropdownPage.openDropdown(customDropdownPage.selectOneDropdown);

        await customDropdownPage.selectCustomOption(customDropdownPage.msOption);

        await expect(customDropdownPage.selectedOneOption).toHaveText('Ms.')
    })

    test('TC_14 - Verify select option from Old Style Select Menu', async ({
        customDropdownPage}) => {

        await customDropdownPage.selectNativeOption(customDropdownPage.oldStyleSelect, 'Red');

        await expect(customDropdownPage.oldStyleSelectedOption).toHaveText('Red');
    })

    test('TC_15 - Verify select multiple options from Multiselect dropdown', async ({
        customDropdownPage}) => {

        await customDropdownPage.openDropdown(customDropdownPage.multiSelectInput);

        await customDropdownPage.selectMultipleOptions([
            customDropdownPage.blueOption,
            customDropdownPage.greenOption
        ]);

        await expect(customDropdownPage.mutiSelectedOptions).toHaveText(['Blue', 'Green']);
    })

    test('TC_16 - Verify select multiple options from Standard multi select', async ({
        customDropdownPage}) => {

        await customDropdownPage.selectNativeOption(customDropdownPage.standardMultiSelect, 'Audi');

        await expect(customDropdownPage.standardMultiSelectedOption).toHaveText('Audi');
    })

})
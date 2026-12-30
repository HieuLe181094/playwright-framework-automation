import {test, expect} from "../../fixtures/pages.fixture";

test.describe('Dropdown Tests', () => {

    test.beforeEach(async ({dropdownPage}) => {
        await dropdownPage.goto();
    });

    test.afterEach(async ({page}, testInfo) => {
        console.log(`Test: ${testInfo.title}`);
        console.log(`Final URL: ${page.url()}`);
        console.log(`Status: ${testInfo.status}`);
    })

    test('TC_11 - Verify select option from static dropdown', async ({
        dropdownPage}) => {
        await dropdownPage.selectDropdownOption('1');

        await expect(dropdownPage.selectedOption).toHaveText('Option 1');
    })
})
import { test, expect } from '../../fixtures/pages.fixture';
import {
    validLoginData,
    invalidLoginData,
    emptyUsernameData,
    emptyPasswordData} from "../../test-data/login.data";

test.describe('Login Tests', () => {

    test.beforeEach(async ({loginPage}) => {
        await loginPage.goto();
    });

    test.afterEach(async ({page}, testInfo) => {
        console.log(`Test: ${testInfo.title}`);
        console.log(`Final URL: ${page.url()}`);
        console.log(`Status: ${testInfo.status}`);
    })

    test('TC_01 - Verify login successfully using POM', async ({
        loginPage, securePage, page }) => {

        await loginPage.login('tomsmith', 'SuperSecretPassword!');

        await expect(securePage.heading).toBeVisible();
        await expect(securePage.message).toContainText('You logged into a secure area!');

        await securePage.logout();

        await expect(loginPage.loginButton).toBeVisible();

        await expect(loginPage.message).toContainText('You logged out of the secure area!');
    })

// Test Data Management
    test('TC_02 - Verify login successfully', async ({loginPage, page}) => {;
        await loginPage.login(validLoginData.username, validLoginData.password);
        await expect(loginPage.message).toContainText('You logged into a secure area!');
    })

    test('TC_03 - Login with invalid credentials', async ({loginPage, page}) => {
        await loginPage.login(invalidLoginData.username, invalidLoginData.password);
        await expect(loginPage.message).toContainText("Your username is invalid!");
    })

    test('TC_04 - Login with empty username', async ({loginPage, page}) => {
        await loginPage.login(emptyUsernameData.username, emptyUsernameData.password);
        await expect(loginPage.message).toContainText("Your username is invalid!");
    })

    test('TC_05 - Login with empty password.', async ({loginPage, page}) => {
        await loginPage.login(emptyPasswordData.username, emptyPasswordData.password);
        await expect(loginPage.message).toContainText("Your password is invalid!");
    })
})


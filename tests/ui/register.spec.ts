import {test, expect} from '../../fixtures/pages.fixture';
import {registerData} from "../../test-data/register.data";

test.describe('Register Tests', () => {

    test.beforeEach(async({registerPage}) =>{
        await registerPage.goto();
    } );

    test.afterEach(async ({page}, testInfo) => {
        console.log(`Test: ${testInfo.title}`);
        console.log(`Final URL: ${page.url()}`);
        console.log(`Status: ${testInfo.status}`);

    })

    test('TC_06 - Verify registration with all fields empty', async ({
    registerPage}) => {

        await registerPage.register(
            registerData.emptyAll.username,
            registerData.emptyAll.password,
            registerData.emptyAll.confirmPassword
        );
        await expect(registerPage.errorMessage).toContainText('All fields are required.');
    })

    test('TC_07 - Verify username required validation', async ({
        registerPage}) => {
        await registerPage.register(
            registerData.emptyUsername.username,
            registerData.emptyUsername.password,
            registerData.emptyUsername.confirmPassword
        );
        await  expect(registerPage.errorMessage).toContainText('All fields are required.');
    })

    test('TC_08 - Verify password required validation', async ({
        registerPage}) => {
        await registerPage.register(
            registerData.emptyPassword.username,
            registerData.emptyPassword.password,
            registerData.emptyPassword.confirmPassword
        );
        await expect(registerPage.errorMessage).toHaveText('All fields are required.');
    })

    test('TC_09 - Verify password minimum length validation', async ({
    registerPage}) =>{
        await registerPage.register(
            registerData.minimumPassword.username,
            registerData.minimumPassword.password,
            registerData.minimumPassword.confirmPassword
        );
        await expect(registerPage.errorMessage).toHaveText('Password must be at least 4 characters long.');
    })

    test('TC_10 - Verify password mismatch validation', async ({
    registerPage}) => {
        await registerPage.register(
            registerData.passwordMismatch.username,
            registerData.passwordMismatch.password,
            registerData.passwordMismatch.confirmPassword
        );
        await expect(registerPage.errorMessage).toHaveText('Passwords do not match.');
    })
})
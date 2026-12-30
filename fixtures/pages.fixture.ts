import {test as base, expect} from "@playwright/test";
import {LoginPage} from "../pages/login.page";
import {SecurePage} from "../pages/secure.page";
import {RegisterPage} from "../pages/register.page";
import {DropdownPage} from "../pages/dropdown.page";
import {CustomDropdownPage} from "../pages/custom-dropdown.page";


type Pages = {
    loginPage: LoginPage;
    securePage: SecurePage;
    registerPage: RegisterPage;
    dropdownPage: DropdownPage;
    customDropdownPage: CustomDropdownPage;

};

export const test = base.extend<Pages>({
    loginPage: async ({page}, use) => {
        await use(new LoginPage(page));
    },

    securePage: async ({page}, use) => {
        await use(new SecurePage(page));
    },

    registerPage: async ({page}, use) => {
        await use(new RegisterPage(page));
    },

    dropdownPage: async ({page}, use) => {
        await use(new DropdownPage(page));
    },

    customDropdownPage: async ({page}, use) => {
        await use(new CustomDropdownPage(page));
    }
});

export {expect};
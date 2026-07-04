const { test, expect } = require('../Fixture/baseFixture');
const AppConstants = require('../constants/AppConstants');

const JsonReader = require('../utils/JsonReader');

const loginData = JsonReader.login();

test.describe("Login Module", () => {

    test.beforeEach(async ({ page }) => {
    await page.goto(AppConstants.BASE_URL);
    console.log("Login Test Started");
});

    test.afterEach(async () => {
        console.log("Login Test Finished");
    });

    test("Valid Login @smoke @login", async ({ loginPage }) => {

        await loginPage.verifyLoginHeading();

        await loginPage.login(
            loginData.validUser.email,
            loginData.validUser.password
        );

    });

});
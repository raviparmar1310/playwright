const { test } = require('@playwright/test');

const AppConstants = require('../constants/AppConstants');
const ScreenshotHelper = require('../utils/ScreenshotHelper');

test.beforeAll(async ()=> {
    console.log("++++++++++++++++++++++++++++++++++++++++");
    console.log(" Playwright Test Execution Starts ")
    console.log("++++++++++++++++++++++++++++++++++++++++");
});

test.beforeEach(async () => {
    console.log("Open Application");
    await page.goto(
        AppConstants.BASE_URL + AppConstants.LOGIN_PAGE
    );
})

test.afterEach(async ({page}, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus){
        await ScreenshotHelper.capture(
            page,
            testInfo.title.replace(/\s+/g, "_")
        );

        console.log("Screenshot taken : " + testInfo.title)
    }

    console.log("Completed : " + testInfo.title);
})
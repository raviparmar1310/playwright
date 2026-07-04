const { test, expect } = require('@playwright/test');

const AppConstants = require('../constants/AppConstants');
const JsonReader = require('../utils/JsonReader') ;
const login = require('../Pages/LoginPage');
const hooks = require('../hooks/hooks');

const loginData = JsonReader.json

test.describe("login",() => {
    test("Validate that use can able to login with valid username and password @smoke @login", async ({ page }) => {

        await page.enterEmail() 

    }


})
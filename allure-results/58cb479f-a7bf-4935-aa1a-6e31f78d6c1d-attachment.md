# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginFixture.spec.js >> Login Module >> Valid Login @smoke @login
- Location: tests/loginFixture.spec.js:18:5

# Error details

```
ReferenceError: page is not defined
```

# Test source

```ts
  1  | const { test, expect } = require('../Fixture/baseFixture');
  2  | 
  3  | const JsonReader = require('../utils/JsonReader');
  4  | 
  5  | const loginData = JsonReader.login();
  6  | 
  7  | test.describe("Login Module", () => {
  8  | 
  9  |     test.beforeEach(async () => {
> 10 |         await page.goto(AppConstants.URL);
     |         ^ ReferenceError: page is not defined
  11 |         console.log("Login Test Started");
  12 |     });
  13 | 
  14 |     test.afterEach(async () => {
  15 |         console.log("Login Test Finished");
  16 |     });
  17 | 
  18 |     test("Valid Login @smoke @login", async ({ loginPage }) => {
  19 | 
  20 |         await loginPage.verifyLoginHeading();
  21 | 
  22 |         await loginPage.login(
  23 |             loginData.validUser.email,
  24 |             loginData.validUser.password
  25 |         );
  26 | 
  27 |     });
  28 | 
  29 | });
```
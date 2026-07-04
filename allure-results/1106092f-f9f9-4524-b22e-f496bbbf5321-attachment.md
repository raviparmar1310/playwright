# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginFixture.spec.js >> Login Module >> Valid Login @smoke @login
- Location: tests/loginFixture.spec.js:17:5

# Error details

```
TypeError: loginPage.verifyLoginPage is not a function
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
  10 |         console.log("Login Test Started");
  11 |     });
  12 | 
  13 |     test.afterEach(async () => {
  14 |         console.log("Login Test Finished");
  15 |     });
  16 | 
  17 |     test("Valid Login @smoke @login", async ({ loginPage }) => {
  18 | 
> 19 |         await loginPage.verifyLoginPage();
     |                         ^ TypeError: loginPage.verifyLoginPage is not a function
  20 | 
  21 |         await loginPage.login(
  22 |             loginData.validUser.email,
  23 |             loginData.validUser.password
  24 |         );
  25 | 
  26 |     });
  27 | 
  28 | });
```
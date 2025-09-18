import { test, expect } from "@playwright/test"

test("Handling Radio Button", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#male").check();
    await expect(page.locator("#male")).toBeChecked();
    console.log(await page.locator("#male").isChecked());
    console.log(await page.locator("#female").isChecked());
    await page.setDefaultTimeout(2000);
    await page.locator("#female").click();
    console.log(await page.locator("#female").isChecked());
    await page.setDefaultTimeout(2000);

});
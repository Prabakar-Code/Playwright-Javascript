import { test, expect } from "@playwright/test"

test("Handling Checkboxes", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#sunday").click();
    expect(await page.locator("#sunday").isChecked());
    await expect(page.locator("#sunday")).toBeChecked();

});
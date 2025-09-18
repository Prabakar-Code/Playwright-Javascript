import {test, expect } from "@playwright/test"

test("Handling Double Click", async ({page}) =>{
    
    await page.goto("https://testautomationpractice.blogspot.com/");
    const copyText = await page.locator("//button[text()='Copy Text']");
    await copyText.dblclick();

    const field2 =await page.locator("#field2");

    await expect(field2).toHaveValue("Hello World!");

    await page.waitForTimeout(3000);

});
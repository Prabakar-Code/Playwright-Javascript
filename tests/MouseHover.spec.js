import { test, expect } from "@playwright/test"

test('Mouse Hover',async ({page})=>{

   /* await page.goto("https://demo.opencart.com/");
    
    const laptops = await page.locator("//a[normalize-space()='Laptops & Notebooks']");
    const windows = await page.locator("//a[normalize-space()='Windows (0)']");

    //Mouse hover

    await laptops.hover();
    await windows.hover();
    */

    await page.goto("https://testautomationpractice.blogspot.com/");

    const pointMe=await page.locator("//button[text()='Point Me']");
    const laptops=await page.locator("//a[text()='Laptops']");

    //Mouse Hover
    await pointMe.scrollIntoViewIfNeeded();
    await pointMe.hover();
    await laptops.hover();

    await page.waitForTimeout(5000);

});
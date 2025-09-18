import { test, expect } from "@playwright/test"

test("Input box", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#name").fill("Hello");
    await page.fill("#name","world");
    await page.fill("#email", "fuckyou@email.com");
    await page.locator("#phone").type("1122334455");
    await page.pause();


});
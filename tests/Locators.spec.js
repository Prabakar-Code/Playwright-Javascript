import {test, expect } from "@playwright/test"


test("Locators Test",async ({page}) =>{

    await page.goto("https://www.demoblaze.com/index.html");
    await page.locator("#login2").click();
    await page.waitForSelector("#logInModalLabel");
    await page.locator("#loginusername").fill("pavanol");
    await page.locator("#loginpassword").fill("test@123");
    await page.locator("[onclick='logIn()']").click();
    await page.waitForSelector("#logout2");
    await page.click("#logout2");
    await page.close();
});
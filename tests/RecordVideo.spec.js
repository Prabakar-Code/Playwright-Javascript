import {test , expect } from '@playwright/test'

test("Recording the video", async ({page}) => {

    await page.goto("https://www.google.com/");
    await page.locator("[name='q']").fill("Automation");
    await page.waitForTimeout(3000);

});
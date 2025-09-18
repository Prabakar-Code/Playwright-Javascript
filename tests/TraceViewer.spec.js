import {test, expect } from '@playwright/test'

test("Trace Viewer", async({page})=>{

    await page.goto("https://www.google.com/");
    await page.locator("[name='q']").fill("Automation");
});
import {test, expect } from "@playwright/test"

test('Right Click', async ({page})=>{

    await page.goto("http://swisnl.github.io/jQuery-contextMenu/demo.html");

    const clickMe=await page.locator("//span[text()='right click me']");

    //right click 
    await clickMe.click({button: 'right'});
    await page.waitForTimeout(5000);
});
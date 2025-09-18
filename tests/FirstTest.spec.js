import { test, expect } from '@playwright/test';

test('Home Page Test',async ({page})=>{

    await page.goto("https://www.demoblaze.com/index.html");
    const pageTitle=await page.title();
    console.log("Page Title is: ",pageTitle);
    await expect(page).toHaveTitle("STORE");
    const getURL=page.url();
    console.log("URL is: "+getURL);
    await expect(page).toHaveURL("https://www.demoblaze.com/index.html");
    await page.close();
});
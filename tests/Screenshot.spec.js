import {test, expect } from '@playwright/test'

test("Full Screenshots", async({page})=>{

    await page.goto("https://www.google.com/");
    await page.screenshot({path: "tests\\screenshots\\"+Date.now()+"google.png", fullPage: true});
});


test("Screenshots", async({page})=>{

    await page.goto("https://www.google.com/");
    await page.screenshot({path: "tests\\screenshots\\"+Date.now()+"google.png"});
});

test("Element Screenshot", async ({page})=>{

    await page.goto("https://www.google.com/");
    await page.locator("[aria-label='Google']").screenshot({path: "tests\\screenshots\\search.png"});
});
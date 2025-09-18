import {test, expect } from '@playwright/test'

test("Test1",async({page})=>{

    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");

});

test("Test2",async({page})=>{

    await page.goto("https://www.facebook.com/");
    await expect(page).toHaveTitle("Facebook – log in or sign up");

});

test("Test3",async({page})=>{

    await page.goto("https://www.instagram.com/");
    await expect(page).toHaveTitle("Instagram");

});
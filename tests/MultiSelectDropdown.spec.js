import { test, expect } from "@playwright/test"

test("Multi Select Dropdown", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.selectOption("#colors",['Red','Green','White']);

    const colors= await page.locator('#colors option');  
    for(let color of await page.$$('#colors option')){
       console.log(color.textContent());
    }

    await expect(colors).toHaveLength(5);
    await expect(colors.length).toBe(5);

    await page.waitForTimeout(5000);

});
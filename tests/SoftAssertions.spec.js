import {test, expect} from "@playwright/test"

test("Soft Assertions",async({page})=>{

    await page.goto("https://www.demoblaze.com/index.html");
    await expect.soft(page).toHaveTitle("STOre");
    await expect.soft(page).toHaveURL("https://www.demoblaze.com/index.html");
    await expect.soft(page.locator("#tbodyid h4 a")).toHaveCount(9);

});

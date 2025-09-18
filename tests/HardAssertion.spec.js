import {test, expect} from "@playwright/test"

test("Hard Assertions",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/register");
    await expect(page).toHaveTitle("nopCommerce demo store. Register");
    await expect(page).toHaveURL("https://demo.nopcommerce.com/register");
    await expect(page.locator("#Newsletter")).toBeChecked();
    await expect(page.locator("#gender-male")).not.toBeChecked();
    await expect(page.locator("#FirstName")).toHaveAttribute("data-val-required");
    await expect(page).toHaveTitle("nopCommerce demo store. Register");
    
});
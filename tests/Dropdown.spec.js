import {test, expect } from "@playwright/test"

test("Handling Dropdown", async({ page })=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.selectOption("#country","India");
    await page.waitForTimeout(1000);
    await page.locator("#country").selectOption("Brazil");
    await page.waitForTimeout(1000);
    await page.locator("#country").selectText("Canada");
    await page.waitForTimeout(1000);
    await page.locator("#country").selectOption({label: 'France'});
    await page.waitForTimeout(1000);
    await page.locator("#country").selectOption({value: 'uk'});
    await page.waitForTimeout(2000);

   const dropdownOptions = await page.$$("#country option");
  
   for(let option of dropdownOptions){
        console.log(await option.textContent());
}

});
import {test, expect } from "@playwright/test"

test("Handling Date Picker",async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    //1. Using filling the date
    //await page.fill("#datepicker","04-06-2021");
    await page.click("#datepicker");

    const year = '2021';
    const month = 'June';
    const date ='4';

    while(true){

        const mon=await page.locator("//span[@class='ui-datepicker-month']").textContent();
        const yr = await page.locator("//span[@class='ui-datepicker-year']").textContent();

        if(mon == month && yr == year)
            break; 

        if(year <= yr )
            await page.locator("//span[@class='ui-icon ui-icon-circle-triangle-w']").click();
        else
            await page.locator("//span[@class='ui-icon ui-icon-circle-triangle-e']").click();
    }

      //date selection - using loop
     /* const dates = await page.$$("//a[@class='ui-state-default']");

        for (const dt of dates) {
        if (await dt.textContent() === date) {
            await dt.click();
        }
    }*/

     //date selection - direct - no loop
    await page.click(`//a[@class='ui-state-default'][text()='${date}']`);

    await page.waitForTimeout(5000);

});
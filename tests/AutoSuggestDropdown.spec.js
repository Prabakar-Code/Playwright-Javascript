import {test, expect } from "@playwright/test"

test('Auto Suggest Dropdown',async({page})=>{

    await page.goto("https://www.redbus.com/");
    await page.locator("#src").click();
    await page.locator("#src").fill("Chennai");
    await page.waitForSelector("//input[@id='src' and contains(@class,'sc-jlyJG')]");

    const options =await page.$$("//input[@id='src' and contains(@class,'sc-jlyJG')]");

    for(let option of options){
        const value = option.textContent();
        console.log('Dropdown value---> ',value);
    }


    await page.waitForTimeout(3000);



});
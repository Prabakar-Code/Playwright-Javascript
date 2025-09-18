import {test, expect} from "@playwright/test"

test("Locator with Multiple elements", async({page}) =>{

    await page.goto("https://www.demoblaze.com/index.html");
    await page.locator("#login2").click();
    await page.waitForSelector("#logInModalLabel");
    await page.locator("#loginusername").fill("pavanol");
    await page.locator("#loginpassword").fill("test@123");
    await page.locator("[onclick='logIn()']").click();
    await page.waitForSelector("#logout2");

    const links=await page.$$("//a");
    console.log("Length---> "+links.length);

    for(let link of links){
        const productName= await link.textContent();
        console.log("Product Name -->  ",productName);
    }

    const productLinks = await page.$$("//div[@id='tbodyid']//h4/a");

    for(let linkValue of productLinks){
        const productName = await linkValue.textContent();
        console.log("Product Name value ---> "+productName);
    }
    
    await page.close();
});

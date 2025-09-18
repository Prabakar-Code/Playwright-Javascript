import {test, expect} from "@playwright/test"

test("Home Page Test", async({page})=>{

    //Login
    await page.goto("https://www.demoblaze.com/index.html");
    await page.locator("#login2").click();
    await page.locator("#loginusername").fill("pavanol");
    await page.locator('#loginpassword').fill('test@123');
    await page.locator("//button[text()='Log in']").click();

    //Home Page
    const products = await page.$$(".hrefch");
    expect(await products).toHaveLength(9);

    //Logout
    await page.locator("#logout2").click();

});

test("Add to Cart Test", async({page})=>{

    //Login
    await page.goto("https://www.demoblaze.com/index.html");
    await page.locator("#login2").click();
    await page.locator("#loginusername").fill("pavanol");
    await page.locator('#loginpassword').fill('test@123');
    await page.locator("//button[text()='Log in']").click();

    //Add to Cart
    await page.locator("//a[text()='Samsung galaxy s6']").click();
    await page.locator("//a[text()='Add to cart']").click();

    page.on('dialog', async dialog =>{
        await expect(dialog).toContain("Product added.");
        await dialog.accept();
    });
    //Logout
    await page.locator("#logout2").click();

});
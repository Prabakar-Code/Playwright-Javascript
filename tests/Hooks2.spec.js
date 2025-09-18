import {test, expect} from "@playwright/test"

let page;

test.beforeEach(async ({browser})=>{

    page = await browser.newPage();
    //Login
    await page.goto("https://www.demoblaze.com/index.html");
    await page.locator("#login2").click();
    await page.locator("#loginusername").fill("pavanol");
    await page.locator('#loginpassword').fill('test@123');
    await page.locator("//button[text()='Log in']").click();

});

test.afterEach(async ()=>{
    //Logout
    await page.locator("#logout2").click();
});

test("Home Page Test", async()=>{
    //Home Page
    const products = await page.$$(".hrefch");
    expect(await products).toHaveLength(9);

});

test("Add to Cart Test", async()=>{

    //Add to Cart
    await page.locator("//a[text()='Samsung galaxy s6']").click();
    await page.locator("//a[text()='Add to cart']").click();

    page.on('dialog', async dialog =>{
        await expect(dialog).toContain("Product added.");
        await dialog.accept();
    });

});
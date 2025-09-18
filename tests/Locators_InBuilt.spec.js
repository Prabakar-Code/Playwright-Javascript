import {test, expect} from "@playwright/test"

test("Locators in Built functions",async ({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByLabel("Username").toBeVisible;
    await page.waitForSelector("[alt='company-branding']");
    console.log(await page.getByAltText("company-branding").isVisible());
    await page.getByPlaceholder("Username").fill("Admin");
    await page.getByPlaceholder("Password").fill("admin123");
    await page.getByRole('button', { type: 'submit' }).click();
    console.log(await page.getByText(await page.locator("//li[@class='oxd-userdropdown']//p").textContent()).isVisible());
    //console.log(await page.getByTitle().textContent());

});
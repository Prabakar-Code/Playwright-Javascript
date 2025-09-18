import{test, expect} from "@playwright/test"

test("Handling the Drag and Drop", async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    const src = await page.locator("//p[text()='Drag me to my target']");
    const dest = await page.locator("//p[text()='Drop here']");

    //Approach 1
    //await src.dragTo(dest);
    
    //Approach 2
    await src.hover();
    await page.mouse.down();

    await dest.hover();
    await page.mouse.up();

    await page.waitForTimeout(5000);



});
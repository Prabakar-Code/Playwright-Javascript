import {test, expect} from "@playwright/test"

test("Handling Keyboard actions", async({page})=>{

    await page.goto("https://gotranscript.com/text-compare");
    const textField =await page.locator("[name='text1']");
    await textField.scrollIntoViewIfNeeded();
    textField.fill("Learning Automation");
    //CTRL+A
    await page.keyboard.press('Control+A');
    //CTRL+C
    await page.keyboard.press('Control+C');
    //TAB
    await page.keyboard.down('Tab');
    await page.keyboard.up('Tab');
    //CTRL+V
    await page.keyboard.press('Control+V');

    await page.waitForTimeout(5000);

});
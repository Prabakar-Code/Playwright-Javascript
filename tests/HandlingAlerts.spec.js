import{test, expect } from "@playwright/test"


test("Handling Alert with Okay", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");


    page.on('dialog', async dialog=>{
        expect(dialog.type()).toContain("alert");
        expect(dialog.message()).toContain("I am an alert box!");
        expect(dialog.accept());
    });

    await page.locator("#alertBtn").click();
});


test("Handling Confirmation Alert", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog', async dialog=>{
        expect (dialog.type()).toContain("confirm");
        expect (dialog.message()).toContain("Press a button!");
        expect (dialog.dismiss());

    });

    await page.locator("#confirmBtn").click();
    await expect(page.locator("#demo")).toHaveText("You pressed Cancel!"); 

});

test("Handling the Prompt alert", async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog', dialog =>{
       expect (dialog.type()).toContain("prompt");
       expect (dialog.message()).toContain("Please enter your name:")
       console.log(dialog.defaultValue());
       dialog.accept("Thanigai");   
    });

    await page.locator("#promptBtn").click();
    await expect(page.locator("#demo")).toHaveText("Hello Thanigai! How are you today?");

});
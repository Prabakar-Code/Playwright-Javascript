import {test, expect, browser, chromium} from '@playwright/test'

test("Handling Windows/Pages", async()=>{

 const browser = await chromium.launch();
 const context= await browser.newContext();
 
 const page1=await context.newPage();
 await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
 await expect(page1).toHaveTitle("OrangeHRM");


 const page2=await context.newPage();
 await page2.goto("https://www.orangehrm.com/");
 await expect(page2).toHaveTitle("Human Resources Management Software | HRMS | OrangeHRM");

 await page2.waitForTimeout(3000);

});

test.only("Handling Multiple Windows/Pages", async()=>{

     const browser = await chromium.launch();
     const context = await browser.newContext();

     const page1 = await context.newPage();
     await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
     await expect(page1).toHaveTitle("OrangeHRM");

     const pagePromise = context.waitForEvent('page');
     await page1.locator("//a[text()='OrangeHRM, Inc']").click();

     const newPage = await pagePromise;
     await expect(newPage).toHaveTitle("Human Resources Management Software | HRMS | OrangeHRM");

     await page1.waitForTimeout(3000);


});

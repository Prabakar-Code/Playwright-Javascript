import {test, expect } from "@playwright/test"

test("Handling double File upload", async({page})=>{

    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php");
   
    await page.locator("#filesToUpload").setInputFiles(['tests\\testData\\file1.pdf','tests\\testData\\file2.pdf']);
    await page.waitForTimeout(3000);

    await expect (page.locator("#fileList li:nth-child(1)")).toHaveText("file1.pdf");
    await expect (page.locator("#fileList li:nth-child(2)")).toHaveText("file2.pdf");
    await page.waitForTimeout(3000);

    await page.locator("#filesToUpload").setInputFiles([]);
    await expect (page.locator("#fileList li:nth-child(1)")).toHaveText("No Files Selected");
    await page.waitForTimeout(3000);


});

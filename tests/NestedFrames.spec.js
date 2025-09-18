import {test, expect } from "@playwright/test"

test("Handling Nested Frames", async({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/");
    const frame3 =await page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_3.html'});
    await frame3.locator("[name='mytext3']").fill("Vel");

    const child =await frame3.childFrames();
    console.log("Child Frame count: "+child.length);
    await child[0].locator("[aria-label='I am a human']").check();
    await page.waitForTimeout(5000);
    

});
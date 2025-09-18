import {test, expect} from "@playwright/test"

test("Handling iFrames", async({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/");
    const count =page.frames();
    console.log("Frames Count: "+count.length);

    //Using frame name or URL
    const frame2=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_2.html'});
    await frame2.locator("[name='mytext2']").fill("Hello");
    await page.waitForTimeout(5000);

    //Using framelocator
    const frame1 = await page.frameLocator("//frame[@src='frame_1.html']");
    frame1.fill("//input[@name='mytext1']","Thanigai");

});
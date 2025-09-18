import {test, expect } from '@playwright/test'

test("Playwright Annotations--> Test",async({page})=>{

    console.log("This is test...!")
});

test.skip("Playwright Annotations --->Skip",async({page})=>{
    
    console.log("This is test skip...!")
});

test.slow("Playwright Annotations ----> Slow",async({page})=>{
    
    console.log("This is test slow...!")
});

test.fixme("Playwright Annotations---> Fixme",async({page})=>{
    
    console.log("This is test fixme...!")
});

test.fail("Playwright Annotations ---> Fail",async({page})=>{
    
    console.log("This is test fail...!")
});
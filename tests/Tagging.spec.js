import {test, expect} from '@playwright/test'

test('Tagging Test1@sanity', async ({page})=>{

    console.log("Test1...!"); 

});

test("Tagging Test2@smoke", async ({page})=>{

    console.log("Test2...!"); 

});

test("Tagging Test3@reg", async ({page})=>{

    console.log("Test3...!"); 

});

test("Tagging Test4@sanity@reg", async ({page})=>{

    console.log("Test4...!"); 

});

test("Tagging Test5@reg@smoke", async ({page})=>{

    console.log("Test5...!"); 

});

test("Tagging Test6@reg@sanity", async ({page})=>{

    console.log("Test6...!"); 

});

test("Tagging Test7@sanity@smoke", async ({page})=>{

    console.log("Test7...!"); 

});

test("Tagging Test8@smoke@reg", async ({page})=>{

    console.log("Test8...!"); 

});
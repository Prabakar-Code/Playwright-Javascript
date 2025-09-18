import {test, expect } from '@playwright/test'

test.beforeAll(async () => {
  console.log('Before All');
});

test.afterAll(async () => {
  console.log('After All');
});

test.beforeEach(async () => {
  console.log('Before Each');
});

test.afterEach(async () => {
  console.log('After Each');
});

test.describe("Grouping1",()=>{
    test('Test1', async ({page})=>{
    await console.log("Test1");
});

test('Test2', async ({page})=>{
    await console.log("Test2");
});
});

test.describe("Grouping2",()=>{
    test('Test3', async ({page})=>{
    await console.log("Test3");
});

test('Test4', async ({page})=>{
    await console.log("Test4");
});

});
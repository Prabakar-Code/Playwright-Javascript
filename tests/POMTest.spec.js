import {test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage.js';
import { HomePage } from './pages/HomePage.js';
import { Cart } from './pages/Cart.js';

test("Page Object Model Test", async ({page})=>{

    //Login Page
    const login = new LoginPage(page);
    await login.launchBrowserAndEnterURL();
    await login.login('pavanol','test@123');
    await page.waitForTimeout(3000);

    //Home Page
    const home = new HomePage(page);
    await home.addProductToCart("HTC One M9");
    await home.gotoCart();
    await page.waitForTimeout(3000);

    //Addtocart page
    const cart = new Cart(page);
    const isPresent =await cart.checkProductInCart("HTC One M9")
    expect(await isPresent).toBe(true);

});
import playwright, {test} from "@playwright/test";
import LoginPage from "../pages_testcases/login-page.ts";
import ProductPage from "../pages_testcases/product-page.ts";
import CartPage from "../pages_testcases/cart-page.ts";
import InformationPage from "../pages_testcases/information-page.ts";
import CheckoutPage from "../pages_testcases/checkout-page.ts";
import CompletePage from "../pages_testcases/complete-page.ts";
import FilterDropdown from "../pages_testcases/filter-dropdown.ts";
import UserCredentials from "../credentials/swaglabs-credentials.json";
import BuyerInformation from "../credentials/swaglabs-information.json";
// import path from 'path';

let loginpage : LoginPage;
let productPage : ProductPage;
let cartPage: CartPage;
let informationPage: InformationPage;
let checkoutPage: CheckoutPage;
let completePage: CompletePage;
let filterDropdown: FilterDropdown;

test.describe('Standard User', ()=>{
    
test.beforeEach(async({page})=>{
    loginpage = new LoginPage(page);
    filterDropdown = new FilterDropdown(page);
    productPage = new ProductPage(page);
    cartPage = new CartPage(page);
    informationPage = new InformationPage(page);
    checkoutPage = new CheckoutPage(page);
    completePage = new CompletePage(page);
    await page.goto("https://www.saucedemo.com/");    
    await loginpage.LogintoSwaglabs("standard_user", "secret_sauce"); 
})

for (const users of UserCredentials) {  
    test.skip(`Login for - ${users.user}`, async({page})=>{
    await loginpage.LogintoSwaglabs(users.username, users.password);    
})
}

test("Checkout BackPack", async({page})=>{
    test.setTimeout(60_000);    
    
    // let dropdownpage = path.join('D:/Shebin/Automation - Playwright/Playwright Automation Framework/Screenshot/BackPack', 'DropdownPage.png');
    
    await filterDropdown.usingDropdown(); 
    await page.screenshot({path: 'D:/Shebin/Automation - Playwright/Playwright Automation Framework/Screenshot/BackPack/DropdownPage.png', fullPage: true});

    await productPage.checkoutBackPack();   
    await page.screenshot({path: 'D:/Shebin/Automation - Playwright/Playwright Automation Framework/Screenshot/BackPack/CartPage.png', fullPage: true});

    await cartPage.backPackCheckout();    
    const {firstname, lastname, zipcode} = BuyerInformation.Buyers[0];
    await informationPage.EnterInformation(firstname, lastname, zipcode);    
    await checkoutPage.CheckoutDetails();    
    await completePage.CompleteDetails();
    await page.close();
})
})

test.describe('Performance User', ()=>{
    
test.beforeEach(async({page})=>{
    loginpage = new LoginPage(page);
    filterDropdown = new FilterDropdown(page);
    productPage = new ProductPage(page);
    cartPage = new CartPage(page);
    informationPage = new InformationPage(page);
    checkoutPage = new CheckoutPage(page);
    completePage = new CompletePage(page);
    await page.goto("https://www.saucedemo.com/");    
    await loginpage.LogintoSwaglabs("performance_glitch_user", "secret_sauce"); 
})

test.skip("Checkout BikeLight", async({page})=>{ // Reusable method test case
    test.setTimeout(60_000);    
    await productPage.checkoutBikeLight();    
    await cartPage.bikeLightCheckout();    
    await informationPage.EnterInformation(BuyerInformation.Buyers[1].firstname, BuyerInformation.Buyers[1].lastname, BuyerInformation.Buyers[1].zipcode);
    await checkoutPage.CheckoutDetails();    
    await completePage.CompleteDetails();
    await page.close();
})

})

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

let loginpage : LoginPage;
let productPage : ProductPage;
let cartPage: CartPage;
let informationPage: InformationPage;
let checkoutPage: CheckoutPage;
let completePage: CompletePage;
let filterDropdown: FilterDropdown;

test.skip();

for (const [index, users] of UserCredentials.entries()) {

    test(`${users.user}`, async ({ page }) => {

        loginpage = new LoginPage(page);
        filterDropdown = new FilterDropdown(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);
        informationPage = new InformationPage(page);
        checkoutPage = new CheckoutPage(page);
        completePage = new CompletePage(page);

        await page.goto("https://www.saucedemo.com/");

        await loginpage.LogintoSwaglabs(
            users.username,
            users.password
        );

        const buyer = BuyerInformation.Buyers[index];

        if (index === 0) {
            await filterDropdown.usingDropdown();
            await productPage.checkoutBackPack();
            await cartPage.backPackCheckout();
        }

        if (index === 1) {
            await productPage.checkoutBikeLight();
            await cartPage.bikeLightCheckout();
        }

        await informationPage.EnterInformation(
            buyer.firstname,
            buyer.lastname,
            buyer.zipcode
        );

        await checkoutPage.CheckoutDetails();
        await completePage.CompleteDetails();
    });
}
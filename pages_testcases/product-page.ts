import {Locator, Page} from "@playwright/test";

export default class ProductPage{

    public readonly _page;   
    private readonly productlink: Locator;
    private readonly backtoproducts: Locator;
    private readonly backpackaddtocart: Locator;
    private readonly cartIcon: Locator;
    private readonly bikelightaddtocart: Locator;
    private readonly cartPage: Locator;

    constructor(page: Page){

         this._page = page;
         this.productlink = page.locator('#item_4_title_link');
         this.backtoproducts = page.getByRole('button', {name: 'Back to products'});
         this.backpackaddtocart = page.getByTestId("add-to-cart-sauce-labs-backpack");
         this.bikelightaddtocart = page.getByTestId("add-to-cart-sauce-labs-bike-light");
         this.cartPage = page.locator("(//div[@data-test = 'inventory-item'])").nth(0);
         this.cartIcon = page.getByTestId('shopping-cart-link');
         
    }

    async clickProductAddtoCart(){
        
        await this.productlink.click();
        await this._page.screenshot({path: 'D:/Shebin/Automation - Playwright/Playwright Automation Framework/Screenshot/BackPack/ProductDetailsPage.png'});
        await this.backtoproducts.click();
        await this.backpackaddtocart.click();
        await this.cartPage.screenshot({path: 'D:/Shebin/Automation - Playwright/Playwright Automation Framework/Screenshot/BackPack/SauceLabElement.png'});               
    }

    async clickBikeLightAddtoCart(){
        await this.bikelightaddtocart.click();
    }

    async clickCartIcon(){
        await this.cartIcon.click();
    }

    async checkoutBackPack(){
        await this.clickProductAddtoCart();
        await this.clickCartIcon();
    }

    async checkoutBikeLight(){
        await this.clickBikeLightAddtoCart();
        await this.clickCartIcon();
    }

}
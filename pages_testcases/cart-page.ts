import { expect, Locator, Page } from "@playwright/test";

export default class CartPage{

    private readonly backPackPriceText: Locator;
    private readonly bikeLightPriceText: Locator;
    private readonly bikeLightText: Locator;
    private readonly checkoutButton: Locator;
    public readonly _page;

    constructor(page: Page){
    this._page = page;
    this.backPackPriceText = page.locator("//div[@data-test='inventory-item-price']").nth(0);
    this.bikeLightPriceText = page.locator("//div[@data-test='inventory-item-price']").nth(1);
    this.bikeLightText = page.getByRole('link', {name: 'Sauce Labs Bike Light'});
    this.checkoutButton = page.getByRole('button', {name: 'Checkout'});
    }

    async verifyBackPackPrice(){
        await expect(this.backPackPriceText).toHaveText("$29.99");
    }

    async verifyBikeLightPrice(){
        await expect(this.bikeLightPriceText).toHaveText("$9.99");
    }
    async verifyBikeLightText(){
        await expect(this.bikeLightText).toHaveText("Sauce Labs Bike Light");
    }

    
    async clickCheckout(){
        await this.checkoutButton.click();
    }

    async backPackCheckout(){
        await this.verifyBackPackPrice();
        await this.clickCheckout();
    }

    async bikeLightCheckout(){
        // await this.verifyBikeLightPrice();
        // await this.verifyBikeLightText();
        await this.clickCheckout();
    }
}


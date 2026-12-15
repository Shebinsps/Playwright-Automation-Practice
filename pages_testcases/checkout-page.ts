import { expect, Locator, Page } from "@playwright/test";

export default class CheckoutPage{

    private readonly totalPrice: Locator;
    private readonly finishButton: Locator;
    public readonly _page;

    constructor(page: Page){
        this._page = page;
        this.totalPrice = page.locator("//div[@data-test='total-label']");
        this.finishButton = page.getByRole('button', {name: 'Finish'});
    }

    async CheckoutDetails(){
        // await expect(this.totalPrice).toHaveText("Total: $32.39");
        await expect(this.finishButton).toBeVisible();
        await expect(this.finishButton).toBeEnabled();
        console.log("Finish starts");
        await this.finishButton.click();
        await this._page.waitForURL("https://www.saucedemo.com/checkout-complete.html");
        console.log("Finish completed");
    }
}




import { expect, Locator, Page } from "@playwright/test";

export default class CompletePage{

    private readonly line1: Locator;
    private readonly line2: Locator;
    private readonly generatePDFButton: Locator;
    private readonly backHome: Locator;
    public readonly _page;

    constructor(page: Page){
        this._page = page;
        this.line1 = page.locator("//h2[@class='complete-header']");
        this.line2 = page.locator("//div[@class='complete-text']")
        this.backHome = page.getByRole('button', {name: 'Back Home'});
        this.generatePDFButton = page.getByRole('button', {name: 'Generate PDF order'})

    }

    async CompleteDetails(){
        // await expect(this.line1).toHaveText("Thank you for your order!");
        // await expect(this.line2).toHaveText("Your order has been dispatched, and will arrive just as fast as the pony can get there!");
        // await this.backHome.click();
        await this.generatePDFButton.click();
              
        console.log("Completed the shopping")
    }
}
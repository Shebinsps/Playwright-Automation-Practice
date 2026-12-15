import { expect, Locator, Page } from "@playwright/test";

export default class HandleAlert {
    private readonly simpleAlert: Locator;
    private readonly confirmAlert: Locator;
    private readonly promptAlert: Locator;
    private readonly _page: Page;

    constructor(page: Page) {
        this._page = page;
        this.simpleAlert = page.locator("#alertButton");
        this.confirmAlert = page.locator("#confirmButton");
        this.promptAlert = page.locator("#promtButton");
    }

    async handleSimpleAlert() {

        // this._page.on('dialog', async Dialog=>{
        //     await this._page.waitForTimeout(2000);
        //     await Dialog.accept();
        // })

        // await this.simpleAlert.click();

        // or
        const promiseDialog = this._page.waitForEvent('dialog');
        await this.simpleAlert.click();
        const dialog = await promiseDialog;
        // expect(dialog.message()).toBe("You clicked a button");
        console.log(dialog.message());
        await dialog.accept();
// or
        // const [dialog] = await Promise.all([this._page.waitForEvent('dialog'),this.simpleAlert.click()]);
        // expect(dialog.message()).toBe('You clicked a button');
        // await dialog.accept();

    }

    async confirmHandler(){

        this._page.on('dialog', async _dialog=>{
            await this._page.waitForTimeout(2000);
            console.log(_dialog.message());
            
            // await _dialog.dismiss();
            await _dialog.accept();
        })

        await this.confirmAlert.click();
    }

    async promptAlertHandler(){
        this._page.on('dialog', async _dialog=>{
            await this._page.waitForTimeout(3000);
            await _dialog.accept("David Sam");
            console.log(await _dialog.message());
            console.log(await _dialog.type());
            
        })

        await this.promptAlert.click();
    }

}
import { Locator, Page } from "@playwright/test";

export default class Download{
    private readonly downloadLink: Locator;
    public readonly _page;

    constructor(page: Page){
        this._page = page;
        this.downloadLink = page.locator("#downloadButton");
    }

    async clickDownloadLink(){

        const promiseDownload = this._page.waitForEvent('download');
        await this.downloadLink.click();
        const download = await promiseDownload;
        await download.saveAs("D:/Shebin/Automation - Playwright/Playwright Automation Framework/Download/" + download.suggestedFilename());
        
    }
}
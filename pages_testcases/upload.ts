import { Locator, Page } from "@playwright/test";

export default class Upload {
    private uploadLink: Locator;
    private _page;

    constructor(page: Page) {
        this._page = page;
        this.uploadLink = page.locator("#uploadFile");
    }

    async clickUploadLink() {

        let inputFiles =[
            "C:/Users/shebin.selson/Pictures/Screenshots/Screenshot 2025-11-07 195021.png/",
            "C:/Users/shebin.selson/Pictures/Screenshots/Screenshot 2025-11-25 201214.png/"
        ]
        for (let file of inputFiles) {
            await this.uploadLink.click();
            await this.uploadLink.setInputFiles(file);
            await this._page.waitForTimeout(4000);
        }

        // await this.uploadLink.click();
        // await this.uploadLink.setInputFiles("C:/Users/shebin.selson/Pictures/Screenshots/Screenshot 2025-11-25 201214.png/");
        
    }
}
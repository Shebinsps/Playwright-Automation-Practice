import { FrameLocator, Locator, Page } from "@playwright/test";

export default class Frames{

    private readonly firstFrame: FrameLocator;
    private readonly firstFrameTextBox: Locator;
    private readonly firstFrameEmail: Locator;
    private readonly nestedFrame: FrameLocator;
    private readonly nestedFrameEmail: Locator;
    private readonly _page;

    constructor(page: Page){
        this._page = page;
        this.firstFrame = page.frameLocator("//iframe[@title='First Frame']");
        this.firstFrameTextBox = this.firstFrame.getByPlaceholder("Enter name");
        this.firstFrameEmail = this.firstFrame.getByPlaceholder("Enter email");

        this.nestedFrame = this.firstFrame.frameLocator("//iframe[contains(@title,'Inner Frame')]");
        this.nestedFrameEmail = this.nestedFrame.locator("//input[starts-with(@placeholder,'Enter')]").last();
    }

    async frameFunctionality(){
        await this.firstFrameTextBox.fill("David");
        await this.firstFrameEmail.fill("david@gmail.com");
        await this.nestedFrameEmail.fill("sam@gmail.com")
    }

}
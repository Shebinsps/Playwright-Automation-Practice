import { Locator, Page } from "@playwright/test";

export default class MultiWindows{
    private readonly clickMultipleWindowsButton: Locator;
    private readonly clickPromptAlertButton: Locator;
    private readonly clickHomePageButton1: Locator;
    private readonly clickDropdown: Locator;
    private readonly _page;
  
    constructor(page: Page){
        this._page = page;
        this.clickMultipleWindowsButton = page.getByRole('button', {name: 'Multiple windows'});
        this.clickDropdown = page.locator("#fruits");
        this.clickPromptAlertButton = page.getByRole('button', {name: 'Prompt Alert'});
        this.clickHomePageButton1 = page.getByRole('button', {name: 'Open Home Page'});
    }

    async multipleWindowsSwitch(){
        await this.clickMultipleWindowsButton.click();
        await this.clickMultipleWindowsButton.click();

        const totalPages = this._page.context().pages(); //Important Line
        // console.log(totalPages.length);
        // for (const total of totalPages) {
        //     console.log(await total.title());
        //     console.log(await total.url());        
        // }
        const [homepage, alertpage, dropdownpage] = totalPages;
        return {homepage, alertpage, dropdownpage};
    }
    async selectDropdownPage(){
        
        console.log(await this._page.title());

        await this.clickDropdown.waitFor({ state:'attached', timeout: 30000 });
        await this.clickDropdown.selectOption({ label: 'Orange' });  
        await this._page.waitForTimeout(2000);      
    }
    
    async ClickPromptAlert(){
        console.log(await this._page.title());

        await this._page.waitForTimeout(4000);
        await this._page.on('dialog', async _dialog=>{
        _dialog.accept("Okay to GO");
        await this._page.waitForTimeout(2000);
        })
        
        await this.clickPromptAlertButton.waitFor({state:'attached', timeout: 10000});
        await this.clickPromptAlertButton.click();
    }  
        
    async clickHomePage(){
        console.log(await this._page.title());
        
        await this.clickHomePageButton1.waitFor({state:'attached', timeout: 10000});
        await this.clickHomePageButton1.click();
        await this._page.waitForTimeout(2000);

    } 


}
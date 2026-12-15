import { expect, Locator, Page } from "@playwright/test";

export default class RadioButton{

    private readonly radiobutton1: Locator;
    private readonly radiobutton2: Locator;
    private readonly radiobutton3: Locator;
    private readonly radiobutton4: Locator;
    private readonly radiobutton5: Locator;
    private readonly radiobutton6: Locator;
    private readonly radiobutton7: Locator;

    private readonly checkbox: Locator;
    

    constructor(page: Page){
        this.radiobutton1 = page.locator("#no");
        this.radiobutton2 = page.locator("#one");
        this.radiobutton3 = page.locator("#nobug");
        this.radiobutton4 = page.locator("#bug");
        this.radiobutton5 = page.locator("#foo");
        this.radiobutton6 = page.locator("#maybe");
        this.radiobutton7 = page.locator("#notfoo");

        this.checkbox = page.getByRole('checkbox', {name: 'Remember me'});

    }

    async UsingRadioButton(){
        await this.radiobutton1.click();
        await this.radiobutton2.click();
        await this.radiobutton3.click();
        await this.radiobutton4.click();
        if(await this.radiobutton7.isChecked()){
            await this.radiobutton5.click();
        }
        // await this.radiobutton5.click();
        await expect(this.radiobutton6).not.toBeEnabled();
        await this.checkbox.uncheck();

    }
}
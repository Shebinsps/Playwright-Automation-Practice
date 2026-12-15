import { Locator, Page } from "@playwright/test";

export default class DatePicker {
    private readonly selectDate: Locator;
    private readonly dataAndTime: Locator;
    public _page;

    constructor(page: Page){
        this._page = page;
        this.selectDate = page.locator("#datePickerMonthYearInput");
        this.dataAndTime = page.locator("#dateAndTimePickerInput");
    }

    async selectDateAndTime(){

        await this.selectDate.fill("12/10/2026");
        
        // await this._page.waitForTimeout(2000);
        await this.dataAndTime.fill("December 10, 2026 4:15 PM")
       
    }
}
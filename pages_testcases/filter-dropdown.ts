import { Locator, Page } from "@playwright/test";

export default class FilterDropown{

    private readonly dropdownvalue: Locator;
   
    constructor(page: Page){

        this.dropdownvalue = page.locator(".product_sort_container");
       
    }

    async usingDropdown(){
        console.log("First Element Found");
        await this.dropdownvalue.selectOption({label: 'Price (high to low)'});
        await this.dropdownvalue.selectOption({label: 'Price (low to high)'});
        await this.dropdownvalue.selectOption({index: 2});
        await this.dropdownvalue.selectOption({value: 'az'});
    }
}
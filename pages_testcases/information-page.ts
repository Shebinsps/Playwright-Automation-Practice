import { Locator, Page } from "@playwright/test";

export default class InformationPage{

    private readonly firstName: Locator;
    private readonly lastName: Locator;
    private readonly zipCode: Locator;
    private readonly continueButton: Locator;

    constructor(page: Page){
        this.firstName = page.getByPlaceholder("First Name");
        this.lastName = page.getByPlaceholder("Last Name");
        this.zipCode = page.getByPlaceholder("Zip/Postal Code");
        this.continueButton = page.getByRole('button', {name: 'Continue'})
    }

    async EnterInformation(firstname: string, lastname: string, zipcode: string){
        await this.firstName.fill(firstname);
        await this.lastName.fill(lastname);
        await this.zipCode.fill(zipcode);
        await this.continueButton.click();
     
    }
}
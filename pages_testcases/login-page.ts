import { Locator, Page } from "@playwright/test";

export default class LoginPage{
    public readonly _page;
    private readonly usernametextbox: Locator;
    private readonly passwordtextbox: Locator;
    private readonly loginbutton: Locator;
    
    constructor(page: Page){
        this._page = page;
        this.usernametextbox = page.getByLabel("Username");
        this.passwordtextbox = page.getByPlaceholder("Password");
        this.loginbutton = page.getByRole('button', { name: 'Login' });
    }

    async LogintoSwaglabs(username: string, password: string){
        await this.usernametextbox.fill(username);
        await this.passwordtextbox.fill(password);
        await this.loginbutton.click();          
    }
        
}
    
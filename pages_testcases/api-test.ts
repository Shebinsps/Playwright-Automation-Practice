import { APIRequestContext, expect } from "@playwright/test";

export default class UsersAPI{
    private readonly _request: APIRequestContext;

    constructor(request: APIRequestContext){
        this._request = request;
    }

    async getUsersAPI(){
        let getResponse = await this._request.get("https://jsonplaceholder.typicode.com/posts");
        let jsonResponse = await getResponse.json();
        console.log(getResponse.status());
        console.log(jsonResponse[0]);
        expect (getResponse.status()).toBe(200);
    }

}
import { APIRequestContext, APIResponse, expect } from "@playwright/test";

export default class CreateUser{
    private readonly _request: APIRequestContext;

    constructor(request: APIRequestContext){
        this._request = request;
    }

    async postUsersAPI(createuser: object){
        let postResponse = await this._request.post("https://jsonplaceholder.typicode.com/posts", {data: createuser});
        console.log(postResponse.status());
        expect (postResponse.status()).toBe(201);

        let jsonPostResponse = await postResponse.json();
        console.log(jsonPostResponse);
        
        
    }


} 
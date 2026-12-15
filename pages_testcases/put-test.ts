import { APIRequestContext, APIResponse, expect } from "@playwright/test";

export default class ModifyUser{
    private readonly _request: APIRequestContext;

    constructor(request: APIRequestContext){
        this._request = request;
    }

    async putUsersAPI(createuser: object){
        let putResponse = await this._request.put("https://jsonplaceholder.typicode.com/posts/11", {data: createuser});
        console.log(putResponse.status());
        // expect (putResponse.status()).toBe(201);

        let jsonPutResponse = await putResponse.json();
        console.log(jsonPutResponse);
        
        
    }


} 
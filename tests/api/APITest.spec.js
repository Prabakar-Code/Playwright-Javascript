import {test, expect } from '@playwright/test'

var userId;

test("Get User", async ({request})=>{

    const response =await request.get("https://reqres.in/api/users?page=2");
    console.log(await response.json());
    expect(await response.status()).toBe(200);
});

test("Create User", async ({request})=>{

    const response = await request.post("https://reqres.in/api/users",{
        date:{
            "name":"Prabakar",
            "job":"Sr SDET"
        },
        headers:{
            "Accept":"application/json"
        }
    });

    console.log(await response.json());
    expect(await response.status()).toBe(201);
    userId = response.get('id');
});

test("Update User", async ({request})=>{
    userId = 10;

    const response = await request.put("https://reqres.in/api/users"+userId,{
        date:{
            "name":"Prabakar",
            "job":"Sr SDET 1"
        },
        headers:{
            "Accept":"application/json"
        }
    });

    console.log(await response.json());
    expect(await response.status()).toBe(201);
    userId = response.get('id');

});

test("Delete User", async ({request})=>{

    userId = 10;
    const response = await request.put("https://reqres.in/api/users"+userId);
    console.log(response.json());
    expect(response.status()).toBe(200);
});
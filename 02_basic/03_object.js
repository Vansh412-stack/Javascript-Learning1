// singleton
Object.create
//object literals
const mysym = Symbol("key1")
const JsUser={
    name:"vijayant",
    [mysym]:"mykey1",

    age:19,
    location:"jaipur",
    email:"vijayant@google.com",
    isLoggedIn :false,
}

//Accessing 
console.log(JsUser.name);
console.log(JsUser["name"])

console.log(JsUser.mysym);//type is string not symbol uses []

console.log(JsUser[mysym])

//modication 
// JsUser.email="vijayant@chatgpt.com";
// Object.freeze(JsUser)//freeze for changes
// JsUser.email="vijayant@microsoft.com";
// console.log(JsUser);


JsUser.greeting = function(){
    console.log("hello JS User");
}

JsUser.greeting2 = function(){
    console.log(`hello JS User ${this.name}`);
}

console.log(JsUser.greeting());
console.log(JsUser.greeting2());
"use strict";// treat all js code as newer version

//Number 
let rollnumber = 123
// bigint for large number
//string => ""
//boolean =>true/false
//null => standalone value
//undefind=> value not assign
//symbol=>uniqe
//object=>collection 
console.log(typeof null);

const id = Symbol('123');
const anotherId= Symbol('123');
console.log(id=== anotherId);//false



//**** NON PRIMITIVE******

const heros = ["batman","ironman","spiderman"];
let obj ={
    name: "vinay",
    age:20,
}
const myfunction =function(){
    console.log("hello world");

}
console.log(typeof myfunction);



//  ++++++++++++++++Memory+++++++++++++++++
// stack(primitive),

let myaddress="xyz sector"
let anotheraddres = myaddress
anotheraddres="abc sector"
console.log(anotheraddres);
console.log(myaddress);




 // heap(Non-primitive)
let userone = {
    email:"user@gmail.ccom",
    upi:"user@ybl"
}
let usertwo=userone
usertwo.email = "api@gmail.com";


console.log(userone.email);
console.log(usertwo.email);
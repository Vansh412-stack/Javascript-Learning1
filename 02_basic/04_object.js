const tinderuser = new Object();
// const tinderUser ={};

tinderuser.name = "vijayant";
tinderuser.email = "vijayant@gmsil.com"
tinderuser.id=100;
tinderuser.isLoggedIn = false;

//object inside object
const regularuser={
    email:"vijayant@gmail.com",
    fullname:{
         username:{
            firstname:"vijayant",
            lastname:"singh"
         }
    }
}
// console.log(regularuser.fullname.username.firstname);



const obj1={1:"A",2:"B",3:"C"}
const obj2 = {4:"a",5:"b",6:"c"}
// console.log(obj1)
//add
obj1[7]="o";


 const obj3= Object.assign({},obj1,obj2);//{}use for not obj1===obj3

//change
 obj3[6]="Z"
//   console.log(obj3[6])//output Z 
//  obj2[6]="y"
//  console.log(obj3[6])//output Z 

//access
// console.log(obj1[1])
// obj2[8]="g";
// console.log(obj2)//g show 

// obj3[9]="r";
// console.log(obj3);//g not show 
// console.log(obj3[3]);

//real world object->
const empl1={
    1:"vinay",
    2:"yash",
    3:"harsh"
}
const empl2={
    4:"bob",
    5:"staff",
    6:"jon"
}

const empf = {...empl1,...empl1}

// const empf = Object.assign({},empl1,empl2);

// //add
// empf[7]="vijayant"
// //change
// empf[3]="harshit"
// //access
// console.log(empf);
// //delete
// delete empf[1];
// console.log(empf);



// const user = [
//     {
//         id:1,
//         email:"vijayant@gmail.com"
//     }
//     {
//         id:2,
//         email:"vijayant@gmail.com"
//     }
// ]
// console.log(user[1].email)

console.log(Object.keys(tinderuser));
console.log(Object.values(tinderuser));
console.log(Object.entries(tinderuser))
console.log(tinderuser.hasOwnProperty('isLoggedIn'));;


const course = {
    coursename:"javascript",
    price:965,
    courseInstructor:"vinay"
    }

 const{price}=course
 const{coursename}=course;
 const{courseInstructor:instructor}=course
// console.log(courseInstructor);
console.log(instructor)
// console.log(coursename)
// console.log(price)

//json
{
    "name":"vinay",
    "price":800
}
[
    {},
    {},
    {}
]



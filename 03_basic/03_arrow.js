const user={
    username:"vinay",
    price:999,
   welcomemessage:function(){
    // console.log(`${this.username} , welcome to website`);
    //    console.log(this)
}
}
// console.log(this)
// user.welcomemessage()
// user.username="sam"
// user.welcomemessage()



// function User(){
//     let username = "vinay"
//     console.log(this.username);
//      console.log(this) SHOW PROTOTYPE
// }
// User();  

// const User = function(){
//     let username = "vinay"
//     console.log(this.username);
// console.log(this)//SHOW PROTOTYPE 
// }
// User(); 

// const User = ()=>{
//     let username = "vinay"
//     console.log(this);//{}empty
// }
// User(); 


// const addtwo =(num1,num2)=>{
//     return num1+num2;
    
// }

// const addtwo =(num1,num2)=> num1+num2;
// const addtwo =(num1,num2)=> (num1+num2)//use{}to return
const addtwo =(num1,num2)=> ({username:"vinay"})
console.log(addtwo(3,4));

    

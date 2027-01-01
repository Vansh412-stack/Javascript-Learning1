// let a = 300

// if(true){
// let a =10
// const b =20
// var c = 30
// console.log("inner let",a);
// }
// console.log("outer",a);

 
// console.log(b);
// console.log(c);

//nested function
 
function one(){
    const username = "vinay";
    function two(){
        const website= "youtube"
        // console.log(username)
    }
    // console.log(website);// website is not defind

    two()

}
one();


if(true){
     const username="vinay"
     if(username==="vinay"){
        const website=" google";
    // console.log(username + website);
    }

//console.log(website)
}
// console.log(username);

// console.log(addone(5));
function addone(num){
    return num + 1

}
// addone(5);

// addtwo(2);  hoisting means do not call before vairable deacleration
const addtwo = function (num){
    return num +2;
} 
addtwo(2);

function handleuser(){
    const user1 ={
        name:"vinay",
        id:1,
    }
      const user2 ={
        name:"yash",
        id:2,
    }

    // const alluser = [user1,user2] ==
  const alluser = {
    user1: {...user1},
    user2: {...user2}
};

    console.log(alluser);

}
handleuser();
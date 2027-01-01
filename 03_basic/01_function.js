// function addtwonumber(number1,number2){
//     console.log(number1+number2);
// }

function addtwonumber(number1,number2){
    // let result = number1+number2
  return number1+number2
}


let result = addtwonumber(5,5);
// console.log(result);

function loginusermessage(username="random"){
     if(!username && username===undefined){
      console.log("please enter a username")
      return
     }
  return`${username} just login`

}

// console.log(loginusermessage())

function calculatecartprice(valu1,valu2,valu3,...num1){// ...(rest operator)set n number of agruments
  return num1
} 
// console.log(calculatecartprice(100,454,255))

// function calculateBill(units) {
//   if(units>0 && units<=100){
//     return units*5
//   }
//   else if(100<units && 200=>units){
//    return units*8
//   }

// else{
//   return units*10 
// }
// }

const user={
  username:"vijayant",
  price:200,
}

function handleobject(anyobject){
  console.log(`Username is = ${anyobject.username} \nprice is = ${anyobject.price}`)
}


//  handleobject(user);
handleobject(
  {
    username:"sam",price:500,
  }
)


const mynewarray=[12,13,14,15];

function returnsecondvalue(getarray){
  console.log(getarray[1]);
}
returnsecondvalue(mynewarray);


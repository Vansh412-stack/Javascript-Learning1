const useremail = "vijayant@gmail.com"

if(useremail){
    console.log("Got user Email")

}else{
    console.log("Don't have user email")
}

//{ falsy value
// false,0,-0,bigint 0n,"",null,undefined,NaN}

//[truthy values
//"0",'false'," ",[],{},function(){}

// if(useremail.email===0 ){
//     console.log("array is empt")
// }
 const emptobj ={}
 if(Object.keys(emptobj).length===0){
    console.log("object is empty")
 }
// Nullish Coalescing Operator (??): null undefind


// let val1;
// val1 = 5??10//5
// val1= null??10//10
// val1= undefined??15??10//15 first value assgin

// //terniary Operator


// condition?true:false

const iceteaprice = 100
iceteaprice <= 80 ? console.log("less than 80"):console.log("more than 80");
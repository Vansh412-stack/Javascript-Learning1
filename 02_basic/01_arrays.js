//Array
//decleration
const myarr = [0,1,2,3,4,5]
const herors = ["batman","ironman","superman"]
const arr2 = new Array(1,2,3,4)
//access
console.log(myarr[2]);

//methods
myarr.push(6);
console.log(myarr)

myarr.pop();
console.log(myarr)

myarr.unshift(-1);
console.log(myarr)

myarr.shift();
console.log(myarr)
console.log(myarr.includes(9));
console.log(myarr.indexOf(9));//-1

const newarr = myarr.join()
console.log(myarr)
console.log(typeof myarr);
console.log(newarr)
console.log(typeof newarr);

//slice -> copy refrence and not add last value
const myn = myarr.slice(1,3)
console.log(myn)
console.log("A",myarr)
//splice ->  changes in orignal array and remove values & also add last values
const myn2 = myarr.splice(1,3)
console.log(myn2);
console.log("b",myarr)












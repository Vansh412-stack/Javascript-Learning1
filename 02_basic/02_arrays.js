const marvel_hero=["thor","Ironman","spiderman"]
const dc_hero=["batman","flash","superman"]

// marvel_hero.push(dc_hero);
// console.log(marvel_hero[3][2]);

// const  allhero = marvel_hero.concat(dc_hero)
// console.log(allhero);

// const allhero=[...marvel_hero,...dc_hero];//use when add more array 
// console.log(allhero)

const deeparray = [1,2,3,[4,5,6],7,[8,9,[10,11]]]//array inside array 

const real_array=deeparray.flat(Infinity);
console.log(real_array)
console.log(deeparray);

console.log(real_array.includes(9))

//convert  string to array

console.log(Array.isArray("vinay"))
console.log(Array.from("vinay"))
console.log(Array.from({name:"vinay"}))//return empty array


let score1=100;
let score2=200;
let score3=300;
 console.log(Array.of(score1,score2,score3))



  let name2="bob";
  let name3="jon";
  let name4="harsh";
  let name5="yash";
 
  const allName = Array.of(name2,name3,name4,name5);
  console.log(allName);

  console.log(typeof name2)
  console.log(typeof allName);

console.log(Array.of("hello",name2))




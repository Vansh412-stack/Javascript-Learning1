// Dates
let MyDate = new Date()
console.log(MyDate.toString ());
console.log(MyDate.toDateString());
console.log(MyDate.toLocaleDateString());

// let mycreateddate=new Date(2026,11,29)
// let mycreateddate=new Date("2026-12-29")
 let mycreateddate=new Date("12-29-2026")

console.log(mycreateddate.toLocaleDateString());

let mytimestamp = Date.now()

console.log(mytimestamp);
console.log(mycreateddate.getTime());
console.log(Math.floor(Date.now()/1000))//in seconds


let newdate=new Date();
console.log(newdate.getDay());
console.log(newdate.getFullYear());
console.log(newdate.getMonth());
console.log(newdate.getTime());
 newdate.toLocaleDateString('default',{
    weekday:"long"
 })
 console.log(newdate);
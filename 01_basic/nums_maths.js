const score = 400
console.log(score)
console.log(typeof score);//number

const balance = new Number(100)
// console.log(typeof balance);//object

 console.log(balance.toString().length);//convert string
 
 console.log(balance.toFixed(2))


 console.log(typeof balance);

 const othernumber = 23.45
  console.log(othernumber.toPrecision(2)) 

  const hundreds =  1000000
  console.log(hundreds.toLocaleString('en-IN'))




  // ******************maths********************

 console.log(typeof Math);
 console.log(Math.abs(-11))//convert postive value
  console.log(Math.round(3.6))
   console.log(Math.floor(2.8))
    console.log(Math.ceil(3.2))
     console.log(Math.min(2,3,4,5))
      console.log(Math.max(2,3,4,5))

      console.log((Math.random()*10)+1);
      //fix values
      const min= 15
      const max= 20
      console.log(Math.floor(Math.random() * (max-min+1) + min))

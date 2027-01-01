// Immediately Invoked Function Expressions(IIFE)
//use iife for prevent global scope pollution and immediatley run

(function chai(){//named iife
    console.log(`DB CONNECTED TWO`);
    })();
    
    ( (name) =>{
    console.log(`DB CONNECTED TWO->${name}`);
    })("vinay");
// iife - immediately invoked function expression

(function chai(){ // Named iife
    console.log("I am here.")
})(); /*-> this ';' is required to prevent error in iife function, 
           beacuse this iife functions do not know where to stop. 
           So you have to put manually the ';' at the and of the iife function, 
           otherwise the next function will not work.*/

( (name) => { // Unnamed iife with parameter
    console.log(`${name} is here.`)
} )('Rishav'); // This how to give parameter and values in iife functions.


  


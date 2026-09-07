var c = 300; // We do not use var because it is function scoped and can lead to bugs, we use let and const which are block scoped

let a = 100; // The variable which are declared and defined outside the curly braces are called global variables and they can be accessed anywhere in the code

if(true){
    let a = 40; // The variable which are declared and defined inside the curly braces are called local variables and they can only be accessed within that block of code
    const b = 50;
    // console.log("Inner :",a); // 40 (local variable)
}

// console.log("Outer :",a); // 100 (global variable)
// // console.log(b); // It will show Error in output because b is a local variable and cannot be accessed outside the block of code where it is defined
// console.log("Outer :",c); // 300 (global variable)



// Nested Scopes
function one(){
    const username = "Rishav";

    function two(){ // This is an inner function which is defined inside the outer function "one". It has access to the variables of the outer function "one" due to the concept of closures in JavaScript.
        const website = "rishav.com";
        console.log(username);
    }

    // console.log(website); // It will show Error in output because website is a local variable and cannot be accessed outside the block of code where it is defined
    // The outer function can't access the variables of inner function.

    // two(); // Calling the inner function to execute its code
}
// one(); // Calling the function to execute its code


if(true){
    const name = "Rishav";
    if(true){
        const website = " rishav.com";
        // console.log(name + website); // Rishav (outer variable is accessible in inner block)
    }
    // console.log(website); // It will show Error in output because website is a local variable and cannot be accessed outside the block of code where it is defined
}
// console.log(name); // It will show Error in output because name is a local variable and cannot be accessed outside the block of code where it is defined



// ********************Interesting Example********************

function addOne(num){
    return num + 1;
}
console.log(addOne(5)); // 6 (the function takes a number as an argument and returns the number incremented by 1)

const addTwo = function(num){ // This is a function expression where we assign an anonymous function to a variable called "addTwo". The function takes a number as an argument and returns the number incremented by 2.
    return num + 2;
    console.log(addTwo(5));
}
addTwo(5); // 7
/* According to their memory allocation( how they are allocated to memory and how they are accessed ) 
    data types can be categorized into two types - 
        Primitive and Non-Primitive data types.
*/

// Primitive data types are stored in stack memory and include - number, string, boolean, null, undefined, symbol, bigint

const score = 100; // number
const scoreValue = 100.3;

const isLoggedIn = false;
const outsideTemp = null;
let userEmail;

const id = Symbol("123");
const anotherId = Symbol("123");
// console.log(id === anotherId); // false (each symbol is unique)

const bigIntNumber = 1234567890123456789012345678901234567890n; // bigint



// Non-Primitive(Reference) data types are stored in heap memory and include - object, array, function.

const heros = ["Iron Man", "Captain America", "Thor"]; // array (which is a type of object)

let myObj = {
    name: "Rishav",
    age: 21,
    isMarried: false
}; // object

const myFunc = function() {
    console.log("Hello, Rishav!");
}// function


//console.log(typeof outsideTemp); // 




/************************************************************************/

// Stack (Premitive), Heap (Non-Premitive)

let myName = "Rishav";
// let anotherName = myName;
let anotherName = "Subhankar";

// console.log(anotherName);
// console.log(myName);


let userOne = {
    email: "user@google.com",
    upi: "user@ybl"
}

let userTwo = userOne;

userTwo.email = "rishav@google.com";

console.log(userOne.email); //
console.log(userTwo.email); //


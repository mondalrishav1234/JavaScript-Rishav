const user = {
    username: "Rishav",
    price: 1000,

    welcomeMsg: function(){ // This is a method of the user object that returns a welcome message using the username property of the object.
            console.log(`Welcome back, ${this.username}!`); // The "this" keyword refers to the current object (user) and allows us to access its properties.
            // console.log(this); // Here this keyword is giving the context of the object which is user object in this case.
        }
}

// user.welcomeMsg();
// user.username = "Subhankar"; // We can change the value of the username property of the user object.
// user.welcomeMsg(); // The welcome message will now reflect the updated username property of the user object.

// console.log(this); // In the global context, "this" refers to the global object (window in browsers, global in Node.js). It does not refer to any specific object and is not defined in strict mode.


// this keyword inside function
// function chai(){
//     let username = "Rishav";
//     console.log(this.username); // In a regular function, "this" refers to the global object (window in browsers, global in Node.js). Since there is no username property on the global object, it will return undefined.
// }
// chai();

// const chai = function(){ // This is a function expression where we assign an anonymous function to a variable called "chai". The function logs the value of "this" to the console.
//     let username = "Rishav";
//     console.log(this); // In a regular function, "this" refers to the global object (window in browsers, global in Node.js). Since there is no username property on the global object, it will return undefined.
// }
// chai();





// Arrow function
const chai = () => {
    let username = "Rishav";
    console.log(this); // In a regular function, "this" refers to the global object (window in browsers, global in Node.js). Since there is no username property on the global object, it will return undefined.
}
// chai(); // Return {} empty object because in arrow function "this" does not refer to the global object, it refers to the enclosing context which is the module itself in Node.js and it is an empty object. In browsers, it will return the window object. Arrow functions do not have their own "this" context, they inherit it from the parent scope.



// const addTwo = (num1, num2) => {
//     return num1 + num2; // The function takes two parameters, num1 and num2, and returns their sum.
// }

// const addTwo = (num1, num2) => num1 + num2; // This is implicit return in arrow fnction.
// const addTwo = (num1, num2) => (num1 + num2); // This is implicit return in arrow fnction with parentheses to return an object literal.The parentheses are used to indicate that we are returning an expression rather than a block of code.
// const addTwo = (num1, num2) => ({username: "Rishav"}); // implicit retrun of object.

// console.log(addTwo(5, 10)); // Calling the function with arguments and logging the result


const myArr = [1, 2, 3, 4, 5];
myArr.forEach((num) => console.log(num)); // Using an arrow function as a callback in the forEach method to log each element of the array to the console.




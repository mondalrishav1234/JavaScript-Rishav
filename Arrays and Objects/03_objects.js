// singleton
// Object.create 

// object literals

const mySym = Symbol("key1"); // Symbol is a unique and immutable primitive value that can be used as a key for object properties. It is often used to create private or hidden properties in objects.

const JsUser =  {
    name: "Rishav",
    "full name": "Rishav Mondal",
    [mySym]: "myValue", // using symbol as a key
    age: 21,
    location: "Kolkata",
    emails: "rishav@gmail.com",
    isLoggedIn: false,
    lastLoggedIn: ['Monday', 'Tuesday'],
}; // object literal syntax

// console.log(JsUser.emails); // console.log(JsUser.name); // accessing the value using dot notation
// console.log(JsUser['emails']); // console.log(JsUser['full name']); // accessing the value using bracket notation
// console.log(JsUser['full name']); // accessing the value using bracket notation with a string key
// console.log( typeof mySym); // accessing the value using the symbol key

JsUser.emails = "rishav@google.com"; // updating the value of the emails property
// Object.freeze(JsUser); // freezing the object to prevent any modifications
JsUser.emails = "rishav@outlook.com"; // this will not update the value because the object is frozen
// console.log(JsUser); // "


JsUser.greetings = function() {
    console.log("Hello JS User!"); // method to greet the user
} // adding a method to the object

JsUser.greetingsTwo = function() {
    console.log(`Hello ${this.name}!`); // using template literals and this keyword to greet the user by name
}; // calling the method to greet the user

console.log(JsUser.greetings()); // Hello JS User!
console.log(JsUser.greetingsTwo()); // Hello Rishav!



const score = 100; // number

const newNumber = new Number(100); // number object
// console.log(newNumber);

// console.log(newNumber.toString().length); // 3
// console.log(newNumber.toFixed(2)); // 100.00 (returns the primitive value of the number object)


const anotherNumber = 100.56789;
// console.log(anotherNumber.toFixed(2)); // 100.57 (rounds the number to 2 decimal places)
// console.log(anotherNumber.toPrecision(3)); // 101 (rounds the number to 3 significant digits)
// console.log(anotherNumber.toPrecision(2)); // 1.01e+2 (returns the number in exponential notation with 2 decimal places)

const hundreds = 100000000;
//console.log(hundreds.toLocaleString("en-IN")); // "100,000,000" (formats the number according to the specified locale)



// ++++++++++++++++++++++++Math+++++++++++++++++++++++++

// console.log(Math); // Go to browser console and check the Math object

// console.log(Math.abs(-5)); // 5 (returns the absolute value of a number)
// console.log(Math.round(4.7)); // 5 (rounds the number to the nearest integer)
// console.log(Math.floor(4.7)); // 4 (rounds the number down to the nearest integer)
// console.log(Math.ceil(4.2)); // 5 (rounds the number up to the nearest integer)
// console.log(Math.min(4,5,7,3)); // 3 (returns the smallest of the given numbers)
// console.log(Math.max(4,5,7,3)); // 7 (returns the largest of the given numbers)

// console.log(Math.random()); // (returns a random number between 0 (inclusive) and 1 (exclusive))
// console.log((Math.random() * 10) + 1); // (returns a random number between 0 (inclusive) and 10 (exclusive))
// console.log(Math.floor((Math.random() * 10) + 1)); // (returns a random integer between 1 and 10 (inclusive))

const min = 10
const max = 20;
console.log(Math.floor(Math.random() * (max - min + 1)) + min); // (returns a random integer between min and max (inclusive))



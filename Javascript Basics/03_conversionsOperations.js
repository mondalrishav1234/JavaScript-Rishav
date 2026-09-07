let score = "23abc"

//console.log(typeof score); // string
//console.log(typeof(score)); // string // 23

let valueInNumber = Number(score)
//console.log(typeof valueInNumber); // number
//console.log(valueInNumber); // 23


// "33" => 33
// "33abc" => NaN
// true => 1
// false => 0
// "abc33" => NaN
// "abc" => NaN  



let isLoggedIn = 1
let booleanIsLoggedIn = Boolean(isLoggedIn)
//console.log(booleanIsLoggedIn); // true

//1 => true
//0 => false
// "" => false; "Rishav" => true
// null => false
// undefined => false


let someNumber = 33
let stringNumber = String(someNumber)
//console.log(stringNumber);
//console.log(typeof stringNumber); 




//**********************Operations****************** */

let value = 3
let negValue = -value
//console.log(negValue); // -3

// console.log(3 + 2); // 5
// console.log(3 - 2);
// console.log(2*2); // 4
// console.log(2**3); // 8 (2 power 3)
// console.log(10/2); // 5
// console.log(5%2); // 1 (remainder)

let str1 = "Hello"
let str2 = "Rishav"
let str3 = str1 + " " + str2
//console.log(str3); // Hello Rishav

// console.log("3" + 2); // 32 (string concatenation)
// console.log("3" + 2 + 2); // 322 (string concatenation)
// console.log(3 + 2 + "3"); // 53 (string concatenation)
// console.log("3" - 2); // 1 (number subtraction)

// console.log(+true); // 1
// console.log(+""); // 0
// console.log(+"33"); // 33
// console.log(+"33abc"); // NaN

let num1, num2, num3;
num1 = num2 = num3 = 2 + 2;

// Prefix and Post Increment and Decrement
let gameCounter = 100
gameCounter++; // gameCounter += 1, gameCounter = gameCounter + 1
console.log(gameCounter); // 103

// Study about Prefix and postfix from mdn web docs for better understanding
const Name = "Rishav" // string
const age = 21 // number

//console.log(Name + " is " + age + " years old."); // Concatenation
//console.log(`${Name} is ${age} years old.`); // Template literals (ES6 feature) or String interpolation


const gameName = new String("chess"); // 
// console.log(gameName); //
// console.log(typeof gameName); // 

// console.log(gameName[0]);
// console.log(gameName.__proto__); // String.prototype

// console.log(gameName.length); // 5

// console.log(gameName.toUpperCase());
// console.log(gameName.toLowerCase());

// console.log(gameName.charAt(0)); // c
// console.log(gameName.indexOf("e")); // 2

//  console.log(gameName.substring(0, 4)); // "ches"
//  console.log(gameName.slice(-10, 4)); // "ches" // it can take negetive values as well, -1 means last character

const newString = "   rishav   ";
// console.log(newString);
// console.log(newString.trim()); // "rishav" (removes whitespace from both ends)

const url = "https://rishav.com/user/rishav%20mondal";
console.log(url.replace("%20", "-")); // "https://rishav.com/user/rishav-mondal" (replaces "%20" with "-")
console.log(url.includes("rishav")); // true (checks if "rishav" is present in the URL)
console.log(url.split("/")); // ["https:", "", "rishav.com", "user", "rishav%20mondal"] (splits the URL into an array based on the delimiter "/")
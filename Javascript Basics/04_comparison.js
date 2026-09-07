// console.log(3 > 2); // true
// console.log(3 < 2); // false
// console.log(3 >= 2); // true
// console.log(3 <= 2); // false
// console.log(3 == 2); // false
// console.log(3 != 2); // true

// console.log("2" > 1); // true
// console.log("02" > 1); // true (string is converted to number)
// console.log("2" > "12"); // true (string is compared character by character, "2" is greater than "1")
// console.log("2" > "3"); // false (string is compared character by character, "2" is less than "3")
// console.log("2" > "02"); // true (string is compared character by character, "2" is greater than "0")

// console.log(null > 0); // false (null is considered less than any number)
// console.log(null == 0); // false (null is only equal to undefined in non-strict equality)
// console.log(null >= 0); // true (null is considered greater than or equal to any number)

// console.log(undefined == 0); // true (both are considered equal in non-strict equality)
// console.log(undefined > 0); // false (undefined is considered less than any number)
// console.log(undefined < 0); // false (undefined is considered less than any number)

// Strict checking (===) checks for both value and type
console.log(3 === 3); // true
console.log(3 === "3"); // false (different types)
console.log(null === undefined); // false (different types)
console.log(null == undefined); // true (both are considered equal in non-strict equality)
// Arrays

const arr1 = [1, 2, 3, 4, 5, 6]; // array of numbers
const arr2 = ["Rishav", "Subhankar", "Koustav", "Santi", "Krish"]; // array of strings
const arr3 = [1, "Rishav", true, null, undefined, { name: "Rishav" }, [1, 2, 3]]; // array of mixed data types
const arr4 = new Array(1, 2, 3, 4, 5); // array created using the Array constructor

// console.log(arr1); // [1, 2, 3, 4, 5, 6]
// console.log(arr1[3]);
// console.log(arr2[3]);
// console.log(arr4[2]);

// Array Methods++++++++++++++++++++

arr1.push(7); // adds 7 to the end of the array
// console.log(arr1); // [1, 2, 3, 4, 5, 6, 7]
arr1.push(8); // adds 8 to the end of the array
// console.log(arr1); // [1, 2, 3, 4, 5, 6, 7, 8]

arr1.pop(); // removes the last element from the array
// console.log(arr1); // [1, 2, 3, 4, 5, 6, 7]

arr1.unshift(0); // adds 0 to the beginning of the array
// console.log(arr1); // [0, 1, 2, 3, 4, 5, 6, 7]

arr1.shift(); // removes the first element from the array
// console.log(arr1); // [1, 2, 3, 4, 5, 6, 7]

// console.log(arr1.length); // 7 (returns the number of elements in the array)
// console.log(arr1.indexOf(4)); // 3 (returns the index of the first occurrence of 4 in the array)
// console.log(arr1.includes(5)); // true (checks if 5 is present in the array)

const newArr = arr1.join(); // "1,2,3,4,5,6,7" (joins the elements of the array into a string separated by commas)
// console.log(newArr);
// console.log(typeof newArr); // string


//Slice , Splice

// const arr1 = [1, 2, 3, 4, 5, 6]; // array of numbers
console.log("A ", arr1);

const newArr1 = arr1.slice(1, 3); // Extract a portion of the array from index 1 to index 3 (exclusive) and returns a new array
console.log(newArr1);
console.log("B ", arr1);

const newArr2 = arr1.splice(1, 3, 10, 11); // (removes 3 elements starting from index 1 and adds 10 and 11 at index 1)
console.log(newArr2);

console.log("C ", arr1);
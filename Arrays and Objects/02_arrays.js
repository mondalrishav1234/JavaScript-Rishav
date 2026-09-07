const marvelHeros = ["Iron Man", "Spider-Man", "Captain America"]
const dcHeros = ["Batman", "Superman", "Wonder Woman"]

// marvelHeros.push(dcHeros); // [ "Iron Man", "Spider-Man", "Captain America", [ "Batman", "Superman", "Wonder Woman" ] ]
// console.log(marvelHeros); // 

// console.log(marvelHeros[3][1]); // Superman (accessing the second element of the nested array)

// const marvelDc = marvelHeros.concat(dcHeros); // 
// console.log(marvelDc); // 

// Spread Operator
const marvelDc = [...marvelHeros, ...dcHeros]; // Do same thing as concat but with a cleaner syntax
// console.log(marvelDc); //


const anotherArr = [1, 2, 3, [4, 5, 6], 7, [8, 9, [10, 11, 12]]];
// console.log(anotherArr.flat(Infinity)); // [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] (flattens the array to a single level)


// console.log(Array.isArray("Rishav")); // false (checks if "Rishav" is an array)
// console.log(Array.from("Rishav"));
// console.log(Array.from({name:"Rishav"})); // Interesting Case ([]- it returns an empty array)

let score1 = 100
let score2 = 200
let score3 = 300
console.log(Array.of(score1, score2, score3)); // [100, 200, 300] (creates a new array from the given arguments)



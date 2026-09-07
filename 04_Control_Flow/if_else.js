// IF
// if(true){

// }

const isUserLoggedIn = true;
const tempreture = 30;

// if(tempreture === 30){
//     console.log("Tempreture is less than 50.")
// }else {
//     console.log("Tempreture is greater than 50.")
// }


// Operators used in control flow statements
// >, <, >=, <=, ==, !=, ===, !==, &&, ||, !


// const score = 200; 

// if (score > 100) {
//     let power = "Fly";
//     console.log(`User Power: ${power}`);    
// }
// console.log(`User Power: ${power}`); // It will show Error in output because power is a local variable and cannot be accessed outside the block of code where it is defined


const balance = 1000;
// if (balance > 500) console.log("Purchase."); // It is a single line statement, so we can omit the curly braces, but it is generally recommended to use curly braces for better readability and to avoid potential bugs in the future when adding more statements to the if block.

// if(balance > 500) {
//     console.log("Balance is greater than 500.");
// }else if(balance < 500) {
//     console.log("Balance is less than 500.");
// }else {
//     console.log(`Balance is : ${balance}.`);
// }


const userLoggedIn = true;
const debitCard = true;
const loggedInWIthgoogle = false;
const loggedInFromEmail = true;

if(userLoggedIn && debitCard){
    console.log("Allow to buy course.");
}

if(loggedInFromEmail || loggedInWIthgoogle){
    console.log("User is logged in.");
}



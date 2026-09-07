function myName(){ // This is a function definition. The function is named "myName" and it does not take any parameters.
    console.log("My name is John Doe!");
}

// myName(); // Calling the function to execute its code



function addTwoNumbers(num1, num2){ // This function takes two parameters, num1 and num2.
    console.log(num1 + num2); // The function returns the sum of num1 and num2.
}

// addTwoNumbers(5, 10); // Calling the function with arguments and logging the result




function addTwoNumbers(num1, num2){ // This function takes two parameters, num1 and num2.
    // const result = num1 + num2; // The function calculates the sum of num1 and num2 and stores it in a variable called "result".
    // return result; // The function returns the sum of num1 and num2.
    return num1 + num2; // The function directly returns the sum of num1 and num2 without storing it in a variable.
}

const result = addTwoNumbers(5, 10); // Calling the function with arguments and logging the result

//console.log("Result is ", result);



function loginUserMsg(username = "Subhankar"){ // This function takes a parameter called "username".
    if(!username){ // The function checks if the username is not provided (i.e., if it's falsy).
        return "Please provide a username."; // If the username is not provided, the function returns a message asking for a username.
    }
    return `Welcome back, ${username}!`; // The function returns a welcome message that includes the username using template literals.
}

// console.log(loginUserMsg("Rishav")); // Calling the function with an argument and logging the result
// console.log(loginUserMsg()); // Calling the function without an argument and logging the result



// Function that takes a variable number of arguments and returns them as an array
function calculateCartPrice(...num1){ // This function uses the rest parameter syntax to accept any number of arguments.
    return num1
}

// console.log(calculateCartPrice(200, 400, 500, 1000)); // Calling the function with multiple arguments and logging the results



// Function that takes an object as an argument and logs the name and price properties of the object
const user = {
    name: "Rishav",
    price: 1000
}

function handleObject(anyObj){
    // console.log(`Name is ${anyObj.name} & Price is ${anyObj.price}`);
}

// handleObject(user); // Calling the function with an object as an argument and logging the result

handleObject({ 
    name: "Subhankar", 
    price: 2000 
}); // Calling the function with an object literal as an argument and logging the result




// Function that takes an array as an argument and returns the second element of the array
const myNewArray = [1, 2, 3, 4, 5];

function returnSecondValue(arr){
    return arr[1]; // This function takes an array as an argument and returns the second element of the array (index 1).
}

// console.log(returnSecondValue(myNewArray)); // Calling the function with an array as an argument and logging the result
console.log(returnSecondValue([10, 20, 30, 40, 50])); // Calling the function with a different array as an argument and logging the result













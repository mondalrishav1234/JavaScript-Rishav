// const tinderUser = new Object(); // Singleton object - creating an empty object using the Object constructor
const tinderUser = {}; // Non-singleton object - creating an empty object using object literal syntax

tinderUser.id = "123456"; // adding a property to the object
tinderUser.name = "Rishav"; // adding a property to the object
tinderUser.isLoggedIn = false; // adding a property to the object

//console.log(tinderUser);

// Nested Objects - Obeject inside an object
const regularUser = {
    email:"rishav@example.com",
    fullname: {
        userfullname:{
            firstname: "Rishav",
            lastname: "Mondal"
        }
    }
}

// console.log(regularUser.fullname.userfullname.firstname); // accessing nested object properties

//Combining objects like arrays
const obj1 = { 1: "one", 2: "two", 3: "three" }; // object with numeric keys
const obj2 = { 4: "four", 5: "five", 6: "six" }; // object with string keys (numeric keys are converted to strings)
const obj3 = {7: "seven", 8: "eight", 9: "nine" }; // object with mixed keys

// const combinedObj = {obj1, obj2, obj3}; // combining objects using object literal syntax, But this will create a nested object with obj1, obj2, and obj3 as properties
// const combinedObj = Object.assign({}, obj1, obj2, obj3); // combining objects using Object.assign() method, this will create a new object with the properties of obj1, obj2, and obj3
const combinedObj = {...obj1, ...obj2, ...obj3}; // combining objects using spread operator, this will create a new object with the properties of obj1, obj2, and obj3

// console.log(combinedObj);



const users = [
    {
        id: 1,
        email: "rishav@gmail.com"
    },
    {
        id: 2,
        email: "rishav@gmail.com"
    },
    {
        id: 3,
        email: "rishav@gmail.com"
    },
    {
        id: 4,
        email: "rishav@gmail.com"
    }
]

users[1].email
// console.log(tinderUser);

// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser));
// console.log(tinderUser.hasOwnProperty('isLoggedIn'));




const course = {
    name: "JavaScript",
    price: "999",
    courseInstructor: "Rishav",
}

// console.log(course.instructor);

const {courseInstructor : instructor} = course; // object destructuring to extract the courseInstructor property from the course object
// console.log(instructor); // Rishav (prints the value of the courseInstructor property)

// {
//     "name": "JavaScript",
//     "price": "999",
//     "courseInstructor": "Rishav",   
// }

[
    {},
    {},
    {}
]




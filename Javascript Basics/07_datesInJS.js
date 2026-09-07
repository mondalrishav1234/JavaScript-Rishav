// Dates

let myDate = new Date(); // current date and time
// console.log(myDate); // current date and time
// console.log(myDate.toString()); // current date and time in string format
// console.log(myDate.toDateString()); // current date in human-readable format
// console.log(myDate.toLocaleString()); // current date and time in locale-specific format
// console.log(myDate.toISOString()); // current date and time in ISO format
// console.log(myDate.getFullYear()); // current year
// console.log(myDate.getMonth()); // current month (0-11, where 0 is January and 11 is December)
// console.log(myDate.getDate()); // current day of the month (1-31)
// console.log(myDate.getHours()); // current hour (0-23)
// console.log(myDate.getMinutes()); // current minute (0-59)
// console.log(myDate.getSeconds()); // current second (0-59)
// console.log(myDate.getTime()); // current time in milliseconds since January 1, 1970

let anotherDate = new Date(2026, 3, 12); // YY/MM/DD (months are 0-indexed)
// console.log(anotherDate); // April 12, 2026

let anotherDate1 = new Date(2026, 3, 12, 5, 25, 30); // YY/MM/DD HH:MM:SS
// console.log(anotherDate1); // April 12, 2026, 5:25:30 AM

// let anotherDate2 = new Date("2026-04-12"); // YYYY-MM-DD (ISO format)
let anotherDate2 = new Date("04-12-2026"); // MM-DD-YYYY (Indian format)
// console.log(anotherDate2); // April 12, 2026

let mytimeStamp = Date.now(); // current time in milliseconds since January 1, 1970
// console.log(mytimeStamp); // current time in milliseconds since January 1, 1970

// console.log(anotherDate.getTime()); // time in milliseconds since January 1, 1970 for the given date

let newDate = new Date();
// console.log(newDate); // current date and time
// console.log(newDate.getMonth()); // current month (0-11, where 0 is January and 11 is December)
// console.log(newDate.getDate()); // current day of the month (1-31)
// console.log(newDate.getDay()); // current day of the week (0-6, where 0 is Sunday and 6 is Saturday)

console.log(newDate.toLocaleString("default", { weekday: "long" })); // current day of the week in long format (e.g., "Monday")













const accountId = 144553
let accountEmail = "user@example.com"
var accountPassword = "password123"
accountCity = "Kolkata"
let accountState // not defined yet

// accountId = 2 // not allowed because of const

accountEmail = "newuser@example.com"
accountPassword = "newpassword456"
accountCity = "Mumbai"

console.log(accountId)

/*
Prefer not to use var
because of issue in block scope and function scope
*/
console.table([accountEmail, accountPassword, accountCity, accountState])
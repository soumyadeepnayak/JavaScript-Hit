const accountId=145523
let accountEmail="Soumyadeep@gmail.com"
var accountPassword="12345"
accountCity="Jalandhar"
let accountState

// accountId=2 // cannot reassign a constant variable
// for assigning variable we use let and var keywords. 
// for constant variable we use const keyword.

/*
Prefer not to use var keyword because of its function scope and hoisting issues.
Use let for variables that may need to be reassigned, and const for variables that should not be reassigned.
*/

accountEmail="Somo@gmail.com"
accountPassword="54321"
accountCity="Ludhiana"

console.log(accountId);

console.table([accountId,accountEmail,accountPassword,accountCity,accountState])

/*
If any variable the value is not assigned then it will be undefined.
*/
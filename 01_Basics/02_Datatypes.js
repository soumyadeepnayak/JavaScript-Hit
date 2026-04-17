"use strict"; // this treat all codes as newer version of js

console.log(3 + 3);


let name="Soumyadeep" // String
let age=21 // Number
let isLoggedIn=false // Boolean
let state=null // null
let accountState;  // undefined
let accountnumber=1234567890123456789012345678901234567890n // BigInt

console.table([typeof(name), typeof(age), typeof(isLoggedIn), typeof(state), typeof(accountState), typeof(accountnumber)]);
// when we use typeof operator it will return the data type of the variable. but for the null it will return object because of a bug in js but it is actually null.


// Data types in JavaScript
/*
1. String: A sequence of characters enclosed in single quotes, double quotes, or backticks.
2. Number: Represents both integer and floating-point numbers.
3. Boolean: Represents a logical entity that can have two values: true or false.
4. Null: Represents the intentional absence of any object value.
5. Undefined: Represents a variable that has been declared but has not been assigned a value.
6. Symbol: A unique and immutable primitive value that can be used as the key of an object property.
7. BigInt: Represents integers with arbitrary precision, allowing for numbers larger than the maximum safe integer in JavaScript.
*/

// 
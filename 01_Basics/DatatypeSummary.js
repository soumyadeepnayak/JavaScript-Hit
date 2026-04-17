// Primitive Datatypes

// Types : String, Number, Boolean,  Null, Undefined, Symbol, BigInt

// Reference Type Datatypes

// Types: Object, Array, Function

// javascript is a dynamically typed language
// we dont need to specify the datatype of the variable at the time of declaration

const id=Symbol("Somo")
const id2=Symbol("Somo")

// console.log(id === id2);

const heroes=["Ironman", "Spiderman", "Shaktiman"] //Arrays

let myObj={
    name:"Somo",
    age:22
}

const functionName=function(){
    console.log("Hello World");
}

// console.log(typeof functionName);
// console.log(typeof myObj);
// console.log(typeof heroes);


/*
Return type of variables in JavaScript
1) Primitive Datatypes
       Number => number
       String  => string
       Boolean  => boolean
       null  => object
       undefined  =>  undefined
       Symbol  =>  symbol
       BigInt  =>  bigint

2) Non-primitive Datatypes
       Arrays  =>  object
       Function  =>  function
       Object  =>  object

Note: typeof null returns "object" which is a known quirk in JavaScript. It is not actually an object, but it is treated as one for historical reasons.
*/


// primitive Datatypes are stored in stack memory and reference type datatypes are stored in heap memory.

let myName="Somo"
let anotherName=myName 

console.log(anotherName);

anotherName="Soumyadeep"
console.log(anotherName);
console.log(myName);


let user1={
    name:"User1",
    email:"user1@gmail.com",
    upi:"user1@upi"
}

let user2=user1

user2.email="user2@gmail.com"
console.log(user1.email);
console.log(user2.email);

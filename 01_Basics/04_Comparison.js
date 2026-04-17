console.log(2!=1);
// comparison operator
// ==, !=, ===, !==, >, <, >=, <=

console.log(2==2); // Dono values same hain, isliye true.


console.log("02">1); // JavaScript string "02" ko number 2 me convert kar deta hai, phir 2 > 1 hota hai, isliye true.
console.log("02"<1); // JavaScript string "02" ko number 2 me convert kar deta hai, phir 2 < 1 hota hai, isliye false.

console.log(null > 0); // null ko number me convert karne par 0 hota hai, isliye 0 > 0 false hota hai.
console.log(null < 0); // null ko number me convert karne par 0 hota hai, isliye 0 < 0 false hota hai.
console.log(null == 0); // null == 0 false hota hai, kyunki null sirf undefined ke barabar hota hai, kisi bhi number ke barabar nahi hota hai.
console.log(null>=0); // null ko number me convert karne par 0 hota hai, isliye 0 >= 0 true hota hai.
console.log(null<=0); // null ko number me convert karne par 0 hota hai, isliye 0 <= 0 true hota hai.

/*
The reason is that an equality check and comparisons > <
work differently.
Comparisons convert null to a number, treating it as 0.
That's why (3) null == 0 is true and (1) null > 0 is false.
*/

console.log(undefined >0); // undefined ko number me convert karne par NaN hota hai, aur NaN kisi bhi number se bada nahi hota hai, isliye false.
console.log(undefined <0); // undefined ko number me convert karne par NaN hota hai, aur NaN kisi bhi number se chhota nahi hota hai, isliye false.
console.log(undefined == 0); // undefined == 0 false hota hai, kyunki undefined sirf null ke barabar hota hai, kisi bhi number ke barabar nahi hota hai.

// === 
console.log(2===2); // Dono values same hain aur dono ka type bhi same hai, isliye true.
console.log(2 !== 2); // Dono values same nahi hain, isliye true.
console.log("2" === 2); // Dono values same h par unka type same nahi hai, isliye false.


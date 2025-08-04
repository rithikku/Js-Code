const userEmail = [];

if (userEmail) {
    console.log("Got user email");
}else{
    console.log("Don't have user email");
}

// falsy value 
// false, 0, -0, BigInt 0n, "", null, undefined, NaN

// truthy values
// "0", 'false', " ", {}, [], function(){}

// Checking array is empty
if (userEmail.length === 0) {
    console.log("Array is empty");
}


const emptyObj = {}

if (Object.keys(emptyObj).length === 0) {
    console.log("Object is empty");
}

// Nullish Coalescing Operator (??) : null undefined -- it is checking null value safty
let val1;
// val1 = 5 ?? 10;
// val1 = null ?? 10;
// val1 = undefined ?? 15;
val1 = null ?? 10 ?? 15;


console.log(val1);



// Terniary Opetaor

// condition ? true : false;

let age = 10
age > 18 ? console.log("Age is greater than 18") : console.log("Age is samller than 18");
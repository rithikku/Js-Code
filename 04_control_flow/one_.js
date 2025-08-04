// if statement 

if (true) {
    
}

if (false) { // if there is false statement then code can't execute
     
}

// >, <, <=, >=, !=, !==
// = single equal to is for assignment 
// == is for checking
// === is for type checking 

const temperature = 41;

// if (temperature === 41) {
//     console.log("less than 50");
// }else{
//     console.log("greater than 50");
// }


const score = 200;

// if (score > 100) {
//     let power = "fly";
//     console.log(`User power : ${power}`);
// }


const balance = 1000;
// if ( balance > 500 ) console.log("test"), console.log("test 2"); // don't do this 

// if (balance < 500) {
//     console.log("less than 500");
// }else if (balance < 750) {
//     console.log("less than 750");
// }else if (balance < 900) {
//     console.log("less than 900");
// }else {
//     console.log("greater than 1200");
// }


const userLoggedIn = true;
const debitCard = true;
const loggedInFromGoogle = false;
const loggedInFromEmail = true;

if (userLoggedIn && debitCard) {
    console.log("Allowed to buy course");
}

if (loggedInFromEmail || loggedInFromGoogle) {
    console.log("User logged in");
}
function SetUsername(username){
    // complex DB calls
    this.username = username;
    console.log("Called");
}

function createUser(username, email, password){
    // explicitely jake methods ko call kar sakte hain
    SetUsername.call(this, username); // referance hold karke rakhna hai issi liye .call laga rahe hain

    this.email = email;
    this.password = password;
}

const chai = new createUser("Chai", "chai@gmail.com", "pass123");
console.log(chai);

// call hamara current execution context kisi or function ko pass kar deta hai -- Interview
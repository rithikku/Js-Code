// _ is representing we are defining a private property 
const User = {
    _email : 'h@hc.com',
    _password : "123",

    get email(){ // usko memory se leke aao..
        return this._email.toUpperCase();
    },

    set password(value){
        this._email = value;
    }
}

const tea = Object.create(User);
console.log(tea.email);
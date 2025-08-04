// getOwnPropertyDescriptor.. tell about the hiddent property of object
// can we change the value of PI in javascript -- Ans is No Example is mention under 
const descripter = Object.getOwnPropertyDescriptor(Math, "PI");
console.log(descripter);

const chai = {
    name: 'ginger chai',
    price: 250,
    isAvailable: true,

    orderChai: function(){
        console.log("Chai nahi bni")
    }
}
console.log(Object.getOwnPropertyDescriptor(chai, "name"));

Object.defineProperty(chai, 'name', {
    writable : false,
    enumerable : false, // if you false the enumerable then you didn't itterate and you didn't loop through the other else...
    configurable : false
})

console.log(Object.getOwnPropertyDescriptor(chai, "name"));

for (let [key, value] of Object.entries(chai)) {
    if (typeof value !== 'function') {
        console.log(`${key} : ${value}`);
    }
}

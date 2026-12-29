function greet(name = "friend") {
 return `Hello, ${name}!`;
}
console.log(greet("Pablo"));

function add(a = 0,b = 0){
    c = a + b;
    return c;
}
console.log(add(10, 15)); // 25

function calculateDiscount(price, percent) {
 return price - (price * percent) / 100;
}
console.log(calculateDiscount(5000, 10));   // 4500

const isAdult = (age) => age >= 18;
console.log(isAdult(17));                   // false

const addArrow = (a = 0,b = 0) => c = a + b;
console.log(add(150, 240)); // 390

function greeting(name="friend"){
}
console.log(greeting("Charles"));






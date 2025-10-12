// Write a script that prints test data 

let username = 'Gambo';
let password = 'Tester101';

let testData = {
  username: username,
  password: password,
}

console.log('Test Data:', testData);

// arithmetic operations
let a = 10
let b = 5
let sum = a + b
let subtraction = a - b
let multiplication = a * b
let division = a / b

console.log('Sum:', sum)
console.log('Subtraction:', subtraction)
console.log('Multiplication:', multiplication)
console.log('Division:', division)

// if-else statement

let age = 16
let country = 'USA'
let text = 'you are an adult in the USA'

if (age >= 18 && country === 'USA') {
  text = 'you are an adult in the USA'
}
else if (age < 18 && country === 'USA') {
  text = 'you are not an adult in the USA'
}
else {
  text = 'you are a minor'
}
console.log(text)

// switch-case statement
let fruit = "mango";

switch (fruit) {
  case "apple":
    console.log("Apples are ₦200 per kg");
    break;
  case "banana":
    console.log("Bananas are ₦150 per bunch");
    break;
  case "mango":
    console.log("Mangoes are ₦300 per dozen");
    break;
  default:
    console.log("Sorry, we don't have that fruit");
}

// loops
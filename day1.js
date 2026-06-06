// Task 1 - Variables and Template Literals
const firstName = "Ashmi";
const lastName = "Dhital";

console.log(`Hello, ${firstName} ${lastName}`);

// Task 2 - let and const Scope
{
let letVariable = "I am a let variable";
const constVariable = "I am a const variable";

console.log(letVariable);
console.log(constVariable);

}

// Uncomment the lines below to observe the scope errors
// console.log(letVariable);
// console.log(constVariable);

// Task 3 - Arrow Function Simple
const greet = (name) => `Hello, ${name}`;

console.log(greet("Ashmi"));

// Task 4 - Arrow Function with Multiple Parameters
const multiply = (a, b) => a * b;

console.log(multiply(5, 6));

// Task 5 - Object Destructuring
const person = {
name: "Ashmi",
age: 19,
country: "Nepal"
};

const { name, country } = person;

console.log(name);
console.log(country);

// Task 6 - Array Destructuring
const numbers = [10, 20, 30, 40];

const [first, second] = numbers;

console.log(first);
console.log(second);

// Task 7 - Default Parameters
function sayHello(name = "Guest") {
return `Hello, ${name}`;
}

console.log(sayHello());

// Task 8 - Rest Operator
function sumAll(...nums) {
return nums.reduce((sum, num) => sum + num, 0);
}

console.log(sumAll(1, 2, 3, 4));

// Task 9 - Spread Operator with Arrays
const array1 = [1, 2, 3];
const array2 = [4, 5];

const mergedArray = [...array1, ...array2];

console.log(mergedArray);

// Task 10 - Merge and Destructure Objects
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };

const mergedObject = { ...obj1, ...obj2 };

const { a: valueA, d: valueD } = mergedObject;

console.log(valueA);
console.log(valueD);
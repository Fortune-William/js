// Arrow function without parameters
const greet = () => {
    console.log("anonymous function")
}
greet()

// Use an arrow function to add two numbers
const add = () => {
    let num1 = 4;
    let num2 = 5;
    let sum = num1 + num2;
    console.log(`the sum of ${num1} and ${num2} is ${sum}`);
}
// Call the function using variable name
add()

// Use an arrow function in multiplication
const multiply = () => {
    let num3 = 12;
    let num4 = 5;
    let product = num3 * num4;
    console.log(`the product of ${num3} and ${num4} is ${product}`);
}
multiply()

// Use an arrow function to check if a number is even or odd
const check = () => {
    let num5 = 7;
    if (num5 % 2 === 0) {
        console.log("The number is even");
    } else {
        console.log("The number is odd");
    }
}
check()
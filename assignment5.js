// The Temperature Converter . Below is a traditional JavaScript function that converts temperature from Fahrenheit to Celsius using the formula:
// C = (F - 32) * 5/9
// Use the arrow function with parameters to convert the temperature from Fahrenheit to Celsius
// C = (F - 32) * 5/9
const convert = (tempinfahrenheit) => {
    let celsius = (tempinfahrenheit - 32) * 5/9;
    console.log(`The temperature in Celsius is ${celsius}`);
}
convert(135)

// The Challenge: The Simple Vault
// Write a single arrow function called createVault that takes a parameter (secretWord) and locks it away. It should return a function that lets you retrive the secret word-but only if you pass the correct password.

// Requirements:1. Create an arrow function createVault that accepts one parameter (secretWord).
// 2. Inside, it returns another arrow function. This returned inner function should take a parameter called password.
// 3. If the password is "openSesame", return the secretWord, otherwise, return "Access Denied".

const createVault = (secretWord) => {
    return (password) => {
        if (password === "openSesame") {
            return secretWord;
        } else {
            return "Access Denied";
        }
    };
};
// Example usage
const vault = createVault("The treasure is buried under the oak tree.");

console.log(vault("openSesame")); // The treasure is buried under the oak tree.
console.log(vault("wrongPassword")); // Access Denied
// Write a script to find and print the largest no. in the array [10, 20, 4, 45, 99, 1] using a for loop
// Array
let numbers = [10, 20, 4, 45, 99, 1];
// Assume the first element is the largest
let big = numbers[0];
// Loop through the array
for (let i = 1;i < numbers.length;i++){
    if (numbers[i] > big){
        big = numbers[i];
    }
}
console.log("The largest number is", big)
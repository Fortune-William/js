// We have an array of fruits let words = ["apple","banana","kiwi","strawberry"]; Use a while loop to check the length of the letters of each word in the array.

let fruits = ["apple","banana","kiwi","strawberry"];
let i = 0;
while (i < fruits.length){
    let fruit = fruits[i];
    let fruitlength = fruit.length;
    console.log("The length of the word is:", fruitlength);
    i++;
}
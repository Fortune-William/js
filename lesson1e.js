// Object - key value pairs
let person = {
    name: "Fortune",
    age: 21,
    city: "limuru",
    country: "Kenya"
}
console.log(person)
// Access a key value pair
// Access name
console.log(person.name)

// Array - ordered list of values
const months = ["January", "February", "March", "April", "May", "June"]
console.log(months)
// Indexing an array
// Access item in index no. 4
console.log(months[4])
// Slicing an array
// Slice from January to April
console.log(months.slice(0, 4))

// Using splice insert 'item' at index 1, delete 0 items
months.splice(1, 0, "item")
console.log(months)
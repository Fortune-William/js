// let and var are used for values that can change(Reassignable) while const is used for values that cannot change(Immutable)
// Example
let city = "nairobi"
city = "mombasa" // reassigning the value of city
console.log(city)

const country = "Kenya"
country = "Uganda" // trying to reassign the value of country. Error since const is used to declare constant variables
console.log(country)

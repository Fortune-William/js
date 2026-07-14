// The challenge: The movie Ticket Calculator
// You are building a ticket booking app. Write a conditional system that calculates the ticket price based on three variables:age(a number),isStudent(a boolean),and isWednesday(a boolean).
// The rules are: toddlers is anyone under 5 years old and they get in for free, seniors are anyone over 65 or 65 years old and they get a senior ticket for $8
// There is a Wednesday Student Discount where if one is a student and its on wednesday they get a special discount price of $6 whereas if they are a student any other day apart from wednesday they pay $10
// Everyone else pays the full price of $12
 let age = 20;
 let isStudent = true;
 let isWednesday = true;
 let ticketPrice ;
//  1.Checking the age
if (age < 5){
    ticketPrice = 0
}else if (age >= 65){
    ticketPrice = 8
}else if (isStudent && isWednesday){
    ticketPrice = 6
}else if (isStudent){
    ticketPrice = 10
}else{
    ticketPrice = 12
}
console.log(ticketPrice)
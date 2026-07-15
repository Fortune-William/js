// Function with parameters
// Using functions with parameters write a programme to calculate the area of a triangle
function triangle(b, h){
    let area = 1/2 * b * h
    console.log(`The area of the triangle is ${area}`)
}
triangle(5, 10)

// Calculate for BMI using functions with parameters(BMI = weight in kg / (height in m)**2)
function bmi(weight, height){
    let bmi = weight / (height * height)
    console.log(`Your BMI is ${bmi}`)
}
bmi(70, 1.8)
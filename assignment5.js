// q1
var number=prompt("Enter a number")
if (number % 3 == 0) {
    alert("Divisible by 3")
}
else{
    alert("Not Divisible")
}
// q2
var num=prompt("Enter any number")
if(num % 2 ==0){
    alert("It's an even number")
}
else{
    alert("It's an odd number")
}
//q3
var age=prompt("Enter your age")
if(age>=18){
    alert("Old Enough")
}
else{
    alert("Too Young")
}
//q4
var name=prompt("Enter your name")
if(name == "Sara"){
    alert("Hi! Dear Sara")
}
//q5
var inp=prompt("Enter a number to check")
switch(inp % 3){
  case 0:
    console.log("Divisible by 3")
    break;
  default:
    console.log("Not divisible by 3")
}
//q6
var character=prompt("Enter any character")
if (character>= "0" && character<= "9"){
  alert("It is a Number")
} 
else if (character>= "A" && character<= "Z"){
  alert("It is Uppercase Letter")
}
else if (character>= "a" && character<= "z"){
  alert("It is Lowercase Letter")
}
else{
  alert("It is a Special Character")
}
//q7
var calculator=Number(prompt("Enter first number"))
var calculator2=Number(prompt("Enter second number"))
var operate=prompt("Enter +, -, /, *")
var result
switch(operate){
  case "+":
    result = calculator + calculator2
    break;
  case "-":
    result = calculator - calculator2
    break;
  case "*":
    result = calculator * calculator2
    break;
  case "/":
    result = calculator % calculator2
    break;
  default:
    result = "Invalid"
}
//q8
var time=prompt("Enter a time in 24 hours format")
if (time>= 0 && time < 1200){
  alert("Good Morning!")
}
else if (time >= 1200 && time < 1700){
  alert("Good Afternoon!")
}
else if (time >= 1700 && time < 2100){
  alert("Good Evening!")
}
else if (time >= 2100 && time <= 2359){
  alert("Good Night!")
}
else{
  alert("Invalid Time")
}
console.log(result)
//q9
var calendar=prompt("Enter a year in YYYY format")
if (calendar % 400 == 0 ){
    alert(calendar + " is a leap year.")
}
else if(calendar % 4 == 0){
    alert(calendar + " is a leap year")
}
else if(calendar % 100 == 0){
  alert(calendar + " it's not a leap year" )
}
else{
    alert(calendar + " is not a leap year.")
}
//q10
var myPassword=1234
var userPassword=prompt("Enter password here")
if (userPassword == "") {
  alert("Please enter your password")
}
else if(userPassword == myPassword){
  alert("Correct! the password you entered matches the original one")
}
else{
  alert("Incorrect password")
}
//q11
var firstName= "Ali"
if (firstName == "Fahad") {
  document.write("Hello Fahad")
}
else{
  document.write("You are not Fahad")
}
//q12
var greeting; 
var hour = 13; 
if (hour < 18) { 
greeting = "Good day"
}
else{ 
greeting = "Good evening"
} 
//q13
var num1=prompt("Enter a number for comparison")
var num2=prompt("Enter the second one")
if (num1 > num2) {
  alert(num1 + " is greater")
}
else if(num2 > num1){
  alert( num2 + " is greater")
}
else(
  alert("Both numbers are equal")
)
//q14
var integer=prompt("Enter any integer")
if (integer > 0){
  alert("Number is positive")
}
else if(integer < 0){
  alert("Number is negative")
}
else{
  alert("It's Zero")
}
//q15
var charac=prompt("Enter any sound to check vowels")
if (charac == "a" || charac == "e" || charac == "i" || charac == "o" || charac == "u"){
  alert("It's a vowel")
}
else{
  alert("It's not a vowel")
}
//q16
var userHour=prompt("What the current hour is?")
if (userHour >= 6 && userHour <=9){
  alert("Breakfast is served")
}
else if(userHour >= 11 && userHour <=1){
  alert("Time for Lunch")
}
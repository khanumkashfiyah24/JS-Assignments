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
else if(userHour >= 5 && userHour <= 8){
  alert("It's dinner time")
}
else{
  alert("Sorry, you'll have to wait, or go get a snack.")
}
//q17
var strVariable = "Hello"
var numVariable = 123
var boolVariable = true
if (typeof strVariable == "string") {
    alert("String type variable")
}
else if (typeof numVariable == "number") {
    alert("Number type variable")
}
else if (typeof boolVariable == "boolean") {
    alert("Boolean type variable")
}
else{
  alert("undefined")
}
//q18
var check=10
var check1=8
if (check != check1) {
  console.log("True")
}
//q19
var month=prompt("Enter the number of month")
month = Number(month)
switch(month){
  case 1 :
  console.log("January")
  break;

  case 2 :
  console.log("February")
  break;

  case 3 :
  console.log("March")
  break;

  case 4 :
  console.log("April")
  break;

  case 5 :
  console.log("May")
  break;

  case 6 :
  console.log("June")
  break;

  case 7 :
  console.log("July")
  break;

  case 8 :
  console.log("August")
  break;

  case 9 :
  console.log("September")
  break;

  case 10 :
  console.log("October")
  break;
 
  case 11 :
  console.log("November")
  break;

  case 12 :
  console.log("December")
  break;

  default:
    console.log("invalid month")
}
// table of 2
// var table=2
// for(var i = 1; i<=10; i++){
//   document.write(table + "x" + i + "=" + (table * i) + "<br>")
// }
// reverse table
var table=2
for(var i = 10; i>=1; i--){
  document.write("<br>" + table + "x" + i + "=" + (table * i) + "<br>")
}
//user se input lekr desired table print kiya h
var multiply= prompt("Enter a number to print it's table")
for(var i = 1; i<=10; i++){
  console.log(multiply + "x" + i + "=" + i * multiply)
}
//run array through loop
var arr=["Apple" , "Mango" , "Banana" , "Orange"]
for(var i = 0; i < arr.length; i++){
  console.log(arr[i])
}
//while loop
var anyValue= 6
var i = 1
while(i <= 10){
  console.log(anyValue + "x" + i + "=" + anyValue * i)
  i++;
}

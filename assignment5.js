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
    console.log(calendar + " is a leap year.")
}
else if(calendar % 4 == 0){
    console.log(calendar + "is a leap year")
}
else if(calendar % 100 == 0){
  console.log(calendar + "it is a leap year" )
}
else{
    console.log(calendar + " is not a leap year.")
}
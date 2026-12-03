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

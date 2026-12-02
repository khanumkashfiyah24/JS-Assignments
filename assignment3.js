var myAge=prompt("Enter Your Age")
var myAge=prompt("Enter your age to check the eligibility")
if(myAge>="18"){
    alert("You're Eligible for CNIC")
}

else{
    alert("You're not Eligible for CNIC")
}

var anyName=prompt("Please enter your name")
if (anyName="John Doe"){
    alert("Hi! " +anyName)
}
else{
    alert("User unrecognized")
}

var city=prompt("Please enter your city")
if (city="Karachi"){
    alert("Welcome to the city of Lights")
}
else{
    alert("City unrecognized")
}

var gender = prompt("Enter your gender:")

if (gender=="male") {
    alert("Good Morning Sir")
}
else if (gender=="female") {
    alert("Good Morning Ma’am")
}
else {
    alert("Invalid input")
}
var color = prompt("Enter traffic signal color:")

if (color=="Red") {
    alert("Vehicles must stop")
}
else if (color=="Yellow") {
    alert("Vehicles should get ready to move")
}
else if (color=="Green") {
    alert("Vehicles can move now")
}
else {
    alert("Invalid signal color")
}
var crntAge=prompt("Enter your cuurent or maximum age")
if(crntAge<="20"){
    alert("You are Welcome!")
}
else{
    alert("Age Ivalid")
}

var fuel=prompt("Enter Remaining Fuel")
if(fuel<="0.25 litres"){
    alert("Please refill the fuel in your car")
}
var calculator=prompt("Enter any number")
var other=prompt("Enter other number")
var operator=prompt("Enter operator")

if (operator==="+"){
    var result= (+calculator) + (+other)
    alert("The result is " +result)
}
else{
    alert("Error")
}


var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true")
}
var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true")
}
var c = 12;
if (c++ === 13) {
    alert("condition 1 is true")
}
if (c === 13) {
    alert("condition 2 is true")
}
if (++c < 14) {
    alert("condition 3 is true")
}
if (c === 14) {
    alert("condition 4 is true")
}
var materialCost = 20000
var laborCost = 2000
var totalCost = materialCost + laborCost
if (totalCost === laborCost + materialCost) {
    alert("The cost equals")
}
if (true) {
    alert("True")
}
if (false) {
    alert("False")
}
if ("car" < "cat") {
    alert("car is smaller than cat")
}


var sub1 = +prompt("Enter marks of subject 1:")
var sub2 = +prompt("Enter marks of subject 2:")
var sub3 = +prompt("Enter marks of subject 3:")
var totalMarks = +prompt("Enter total marks:")
var obtained = (sub1) + (sub2) + (sub3);
var percentage = (obtained / totalMarks) * 100
var grade, remarks;
if (percentage >= 80) {
    grade = "A-one"; remarks = "Excellent"
} else if (percentage >= 70) {
    grade = "A"; remarks = "Good"
} else if (percentage >= 60) {
    grade = "B"; remarks = "You need to improve"
} else {
    grade = "Fail"; remarks = "Sorry"
}
document.write("<h1>Mark Sheet</h1>")
document.write("Total Marks: " + totalMarks + "<br>")
document.write("Marks Obtained: " + obtained + "<br>")
document.write("Percentage: " + percentage + "%<br>")
document.write("Grade: " + grade + "<br>")
document.write("Remarks: " + remarks + "<br>")


var item1 = prompt("Enter name of item 1:")
var item2 = prompt("Enter name of item 2:")
var price1 = +prompt("Enter price of item 1:")
var price2 = +prompt("Enter price of item 2:")
var qty1 = +prompt("Enter quantity of item 1:")
var qty2 = +prompt("Enter quantity of item 2:")
var shipping = +prompt("Enter shipping charges:")
var total = (price1 * qty1) + (price2 * qty2) + shipping
var discount = 0
if (total > 2000) {
    discount = total * 0.10
    total = total - discount
}
document.write("<h1>Shopping Cart Receipt</h1>")
document.write("Item 1: " + item1 + " - Price: " + price1 + " x Qty: " + qty1 + "<br>")
document.write("Item 2: " + item2 + " - Price: " + price2 + " x Qty: " + qty2 + "<br>")
document.write("Shipping: " + shipping + "<br>")
document.write("Discount: " + discount + "<br>")
document.write("Total Cost: " + total + " PKR<br>")


var secret = 7;
var guess = +prompt("Guess a number between 1 to 10:")
if (guess === secret) {
    alert("Bingo! Correct answer")
} else if (guess + 1 === secret) {
    alert("Close enough to the correct answer")
} else {
    alert("Try again!")
}


var num12 = +prompt("Enter a number:")
if (num12 % 3 === 0) {
    alert("Number is divisible by 3")
} else {
    alert("Number is NOT divisible by 3")
}


var teamAName = prompt("Enter name of Team A:")
var teamAScore = +prompt("Enter score of Team A:")
var teamBName = prompt("Enter name of Team B:")
var teamBScore = +prompt("Enter score of Team B:")
if (teamAScore > teamBScore) {
    alert(teamAName + " has won the game!")
} else if (teamBScore > teamAScore) {
    alert(teamBName + " has won the game!")
} else {
    alert("It is a tie!")
}


var strVar = "Hello"
var numVar = 123;
var boolVar = true
if (typeof strVar === "string") {
    alert("String type variable")
}
if (typeof numVar === "number") {
    alert("Number type variable")
}
if (typeof boolVar === "boolean") {
    alert("Boolean type variable")
}


var num15 = +prompt("Enter a number:")
if (num15 % 2 === 0) {
    alert("Even number")
} else {
    alert("Odd number")
}


var temp = +prompt("Enter temperature:")
if (temp > 40) {
    alert("It is too hot outside.")
} else if (temp > 30) {
    alert("The Weather today is Normal.")
} else if (temp > 20) {
    alert("Today's Weather is cool.")
} else if (temp > 10) {
    alert("OMG! Today's weather is so Cool.")
}


var firstNum = +prompt("Enter first number:")
var secondNum = +prompt("Enter second number:")
var operation = prompt("Enter operation: + - * / %")
var result;
if (operation === "+") {
    result = firstNum + secondNum
} else if (operation === "-") {
    result = firstNum - secondNum
} else if (operation === "*") {
    result = firstNum * secondNum
} else if (operation === "/") {
    result = firstNum / secondNum
} else if (operation === "%") {
    result = firstNum % secondNum
} else {
    alert("Invalid operation")
}
alert("Result: " + result)


var day = prompt("Enter day name:")
if (day === "Monday" || day === "Tuesday" || day === "Wednesday" || day === "Thursday" || day === "Friday") {
    alert("It's a week day")
} else if (day === "Saturday") {
    alert("It's weekend");
} else if (day === "Sunday") {
    alert("Yay! It's a holiday")
}


var score = +prompt("Enter your score:")
if (score > 50) {
    alert("You are passed")
} else {
    alert("Try again!")
}


var n1 = +prompt("Enter first number:")
var n2 = +prompt("Enter second number:")
if (n1 > n2) {
    alert("The greater number of " + n1 + " and " + n2 + " is " + n1)
} else if (n2 > n1) {
    alert("The greater number of " + n1 + " and " + n2 + " is " + n2)
} else {
    alert("Both numbers are equal: " + n1)
}


var lang = prompt("Enter language code: es / de / en")
if (lang === "es") {
    alert("Hola, Mundo")
} else if (lang === "de") {
    alert("Hallo, Welt")
} else if (lang === "en") {
    alert("Hello, World")
} else {
    alert("Hello, World")
}


var num22 = +prompt("Enter a number:")
if (num22 > 0) {
    alert("Positive number")
} else if (num22 < 0) {
    alert("Negative number")
} else {
    alert("Zero")
}


var noun = prompt("Enter a noun:")
var number = +prompt("Enter a number:")
if (number === 1) {
    alert(number + " " + noun)
} else {
    alert(number + " " + noun + "s")
}

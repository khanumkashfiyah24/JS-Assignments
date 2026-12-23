
//q1
var student = {
 name: "Ali",
 marks: 75,
 totalMarks: 100
}
if (student.marks >= 50) {
    console.log("Pass")
}
else{
    console.log("Fail")
}
//q2
var employees = [
 { name: "Ali", salary: 25000 },
 { name: "Ahmed", salary: 40000 },
 { name: "Sara", salary: 35000 },
 { name: "Zain", salary: 50000 }
]
var highest= employees[0]
for(var i = 0; i < employees.length; i++){
    if (employees[i].salary > highest.salary) {
        highest = employees[i]
    }
}
console.log(highest)
//q3
var product = {
 name: "Laptop",
 price: 80000,
 discount: 10
}
//disc amount
var discountAmount = product.price * product.discount / 100
//disc price
var discountPrices = product.price - discountAmount
//check
if (discountPrices < product.price){
    console.log("Affordable")
}
else{
    console.log("Expensive")
}
//q4
var students = [
 { name: "Ali", marks: 80 },
 { name: "Sara", marks: 35 },
 { name: "Ahmed", marks: 65 },
 { name: "Zain", marks: 40 },
 { name: "Ayesha", marks: 90 }
]
for(var i = 0; i < students.length; i++){
    if (students[i].marks >= 50) {
    console.log(students[i])
}
}
//q5
var products = [
 { name: "Mobile", stock: 5 },
 { name: "Laptop", stock: 0 },
 { name: "Mouse", stock: 10 },
 { name: "Keyboard", stock: 0 },
 { name: "Monitor", stock: 3 }
]
for(var i = 0; i < products.length; i++){
    if (products[i].stock === 0) {
        console.log(products[i])
    }
}
//q6
 var employees = [ 
{ name: "Ali", salary: 30000, experience: 2 },
{ name: "Sara", salary: 50000, experience: 5 },
{ name: "Ahmed", salary: 40000, experience: 1 },
{ name: "Zain", salary: 60000, experience: 7 } ,
]
for(var i = 0; i < employees.length; i++){
    var bonus
    if (employees[i].experience >= 5) {
        bonus = employees[i].salary * 0.20
    }
    else{
        bonus = employees[i].salary * 0.10
    }
    console.log(employees[i].name + " Bonus: " + bonus) 
}
//q7
// var products = [ 
// { name: "Phone", price: 50000 }
// { name: "Laptop", price: 120000 }
// { name: "Tablet", price: 40000 }, 
// { name: "PC", price: 90000 } 
// ];
function greet(name){
    console.log( "Hello " + name)
}
greet("Faris")
function add(a, b){
    console.log(a + b)
}
add(10, 40)
add(23, 7)
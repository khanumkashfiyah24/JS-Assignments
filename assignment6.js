//q1
var ques= "Hello World"
for(var i = 0; i <=5; i++){
    document.write(ques + "<br>")
}
//q2
var counting= 1
for(var i= 0; i <= 10; i++){
    console.log(counting)
}
//q3
var table= prompt("Enter a number to print it's multiplication table")
var tableLength= prompt("Enter the length of table")
for(var i = 1; i<= tableLength; i++){
    document.write(table + "x" + i + "=" + table * i + "<br>")
}
//q4
var phones= ["Nokia", "Samsung", "Apple", "Sony", "Huawei"]
for(var i = 0; i < phones.length; i++){
    document.write(phones[i] + "<br>")
}
//q5
var fruits=["Apple", "Mango", "Banana", "Orange", "Strawberry"]
for( var i = 0; i < fruits.length; i++){
    document.write(fruits[i] + "<br>")
}
//q6
// var n= prompt("Enter the number of items")
// var user
//q7
document.write("<h4>Counting</h4>")
for(var i = 1; i <= 10; i++){
    document.write(i)
}
document.write("<h4>Reverse Counting</h4>")
for(var i = 10; i >= 1; i--){
    document.write(i)
}
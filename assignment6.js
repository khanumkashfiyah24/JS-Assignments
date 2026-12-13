//q1
document.write("<h4>Question: 01</h4>")
var ques= "Hello World"
for(var i = 0; i <=5; i++){
    document.write(ques + "<br>")
}
//q2
document.write("<h4>Question: 02</h4>")
var counting= 1
for(var i= 0; i <= 10; i++){
    document.write(i + "<br>")
}
//q3
document.write("<h4>Question: 03</h4>")
var table= prompt("Enter a number to print it's multiplication table")
var tableLength= prompt("Enter the length of table")
for(var i = 1; i<= tableLength; i++){
    document.write(table + "x" + i + "=" + table * i + "<br>")
}
//q4
document.write("<h4>Question: 04</h4>")
var phones= ["Nokia", "Samsung", "Apple", "Sony", "Huawei"]
for(var i = 0; i < phones.length; i++){
    document.write(phones[i] + "<br>")
}
//q5
document.write("<h4>Question: 05</h4>")
var fruits=["Apple", "Mango", "Banana", "Orange", "Strawberry"]
for( var i = 0; i < fruits.length; i++){
    document.write(fruits[i] + "<br>")
}
document.write("<h4>Question: 06</h4>")
//q6
var N= prompt("Enter the number of items")
var userItems= []
for(var i = 0; i < N; i++){
    userItems[i]= prompt("Enter value of index" + i)
}
document.write("Number of items " + N + "<br>")
document.write("Items: " + "<br> <br>")
for(var i = 0; i < N; i++){
    document.write(userItems[i] + "<br>")
}
//q7
document.write("<h4>Question: 07</h4>")
document.write("<h4>Counting</h4>")
for(var i = 1; i <= 10; i++){
    document.write(i + ",")
}
document.write("<h4>Reverse Counting</h4>")
for(var i = 10; i >= 1; i--){
    document.write(i + ",")
}
document.write("<h4>Even Numbers</h4>")
for(var i = 0; i <= 20; i+=2){
    document.write(i + ",")
}
document.write("<h4>Odd Numbers</h4>")
for(var i = 1; i <= 19; i+=2){
    document.write(i + ",")
}
document.write("<h4>Series</h4>")
for(var i = 2; i <= 20; i+=2){
    document.write(i + "k, ")
}
//q8
document.write("<h4>Question: 08</h4>")
var bakeryArr = ["Cake", "Apple Pie", "Cookie", "Chips", "Patties"]
var search = prompt("Welcome to Our Bakery! What do you wanna order Sir / Ma'am?")
var found = false
for(var i = 0; i < bakeryArr.length; i++){
    if (bakeryArr[i] === search) {
        alert(search + " is available at index " + i)
        found = true
        break;
    }
}
if (found == false){
    alert(search + " is not available in the list")
}
//q9
document.write("<h4>Question: 09</h4>")
var A = [24, 53, 78, 91, 12]
var largest = A[0]
for (var i = 1; i < A.length; i++){
    if (A[i] > largest){
        largest = A[i]
    }
}
document.write("Largest number is " + largest)
//q10
document.write("<h4>Question: 10</h4>")
var A = [24, 53, 78, 91, 12]
var smallest = A[0]
for (var i = 1; i < A.length; i++){
    if (A[i] < smallest){
        smallest = A[i]
    }
}
document.write("Smallest number is " + smallest)
//q11
document.write("<h4>Question: 10</h4>")
var A = [24, 53, 78, 91, 12]
var largest = A[0]
var smallest = A[0]

for (var i = 1; i < A.length; i++){
    if (A[i] > largest){
        largest = A[i]
    }
}
for (var i = 1; i < A.length; i++){
    if (A[i] < smallest){
        smallest = A[i]
    }
}
document.write("Largest number is " + largest + "<br>")
document.write("Smallest number is " + smallest)
//q12
document.write("<h4>Question: 12</h4>")
for(var i = 5; i <= 100; i+= 5){
    document.write(i + ", ")
}
//q13
document.write("<h4>Question: 13</h4>")
var students = ["Ali", "Sami", "Taha", "Inam"]
var scores = [58, 73, 89, 90]
document.write("<table border = '1'>")
document.write("<tr><th>Students</th><th>Scores</th></tr>")

for(var i = 0; i < students.length; i++){
    document.write("<tr>")
    document.write("<td>" + students[i] + "</td>")
    document.write("<td>" + scores[i] + "</td>")
    document.write("</tr>")
}
document.write("</table>")
//q14
document.write("<h4>Question: 14</h4>")
var newScores = [12, 45, 3, 22, 34, 50]
var stop = Number(prompt("Enter stop value"))
for(var i = 0; i < newScores.length; i++){
    document.write(newScores[i] + "<br>")
    if (newScores[i] == stop) {
        break;
    }
}
//q15
document.write("<h4>Question: 15</h4>")
var quesArr = [[1,2,3],[4,5,6],[7,8,9]]
for(var i = 0; i < quesArr.length; i++){
    for(var j = 0; j < quesArr[i].length; j++){
        document.write(quesArr[i][j] + "")
    }
    document.write("<br>")
}
//q16
document.write("<h4>Question: 16</h4>")
var num = prompt("Enter a number")
for(var x = num; x >= 0; x = x - 0.5){
    document.write(x + ",")
}
//q17
document.write("<h4>Question: 17</h4>")
for(var i = 0; i <= 20; i++){
    if (i % 2 == 0) {
        document.write(i + " is even number <br>")
    }
    else{
        document.write(i + " is odd number <br>")
    }
}
//q18
document.write("<h4>Question: 18</h4>")
var product = 1
for(var i = 1; i <= 7; i +=2){
    product = product * i
}
document.write("The product of the odd integers from 1 to 7 is " + product)
//q19
document.write("<h4>Question: 19</h4>")
var stars = prompt("Enter initial number of stars")
for(var i = stars; i >= 1; i--){
    for(var j = 1; j <= i; j++){
        document.write("*")
    }
    document.write("<br>")
}
//q20
document.write("<h4>Question: 20</h4>")
var lines = prompt("Enter number of lines")
for(var i = 1; i <= lines; i++){
    for(var j = 1; j <= 5; j++){
        document.write("*")
    }
    document.write("<br>")
}
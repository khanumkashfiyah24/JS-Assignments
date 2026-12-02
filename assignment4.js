// q1
var studentsName=[]
// q2
var studentsName2= new Array();
// q3
var stringsArray=["Apple", "Mango", "Banana",]
// q4
var numbersArray=[1,2,3,4]
// q5
var booleanArray=[true, false, true]
// q6
var mixedArray=["Kashfiyah", 22, true, "Karachi"]
// q7
var qualifications=["SSC", "HSC", "BSC", "BS", "BCOM", "MS", "M.Phil", "PhD"]
document.write("<h3>Qualifications</h3>")
document.write(qualifications)
// q8
var students=["Michael", "John", "Tony"]
var studentScore=[320, 230, 480]
console.log(students)
console.log(studentScore)
// q9
var coloursArray=["Red", "Yellow", "Green"]

var userChoice=prompt("Which colour you wanna add in the beginning? ")
coloursArray.unshift(userChoice)

var userEnd=prompt("Which colour you wanna add in the end? ")
coloursArray.push(userEnd)

coloursArray.unshift("Pink", "Aqua")

coloursArray.shift()

coloursArray.pop()

var userDesired=prompt("At which index you wanna add colour?")
var userDesired1=prompt("Which colour you wanna add ?")
coloursArray.splice(userDesired, 0, userDesired1)

var userDel=prompt("At which index you wanna remove colour?")
var userDel1=prompt("Which colour you wanna remove ?")
coloursArray.splice(userDesired, userDel)

console.log(coloursArray)
// q10
var pupilScores=[320, 230, 480, 120]
pupilScores.sort()

console.log(pupilScores)
// q11
var citiesArray=["Karachi", "Lahore", "Multan", "Quetta", "Gilgit", "Islamabad"]
var selectedCities=citiesArray.slice(1,4)

console.log(selectedCities)
// q12
var quesArr = ["This", "is", "my", "cat"]
console.log(quesArr.join(""))
// q13
var devices=[]
devices.push("Keyboard")
devices.push("Mouse")
devices.push("Printer")
devices.push("Monitor")

console.log("Out: " + devices.shift())
console.log("Out: " + devices.shift())
console.log("Out: " + devices.shift())
console.log("Out: " + devices.shift())

var devices2=[]

devices2.push("Keyboard")
devices2.push("Mouse")
devices2.push("Printer")
devices2.push("Monitor")

console.log("Out: " + devices2.pop())
console.log("Out: " + devices2.pop())
console.log("Out: " + devices2.pop())
console.log("Out: " + devices2.pop())

// q14
var phone=["Apple", "Samsung", "Motorolla", "Nokia", "Sony", "Haier"]
document.write("<select>")
document.write("<option>" + phone[0] + "</option>")
document.write("<option>" + phone[1] + "</option>")
document.write("<option>" + phone[2] + "</option>")
document.write("<option>" + phone[3] + "</option>")
document.write("<option>" + phone[4] + "</option>")
document.write("<option>" + phone[5] + "</option>")
document.write("</select>")
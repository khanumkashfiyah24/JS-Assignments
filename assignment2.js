var num1=13
num1+=9
alert("The sum of 13 and 9 is " +num1)
var num2=13
num2-=9
alert("Result of subtracting 9 from 13 is " +num2)
var num3=13
num3*=9
alert("The product of multiplying 13 with 9 is " +num3)
var num4=13
num4/=9
alert("The quotient of dividing 13 by 9 is " +num4)
var num5=13
num5%=9
alert("Remainder of dividing 13 by 9 is " +num5)
var ticketPrice=600
ticketPrice*=5
document.write("The cost of buy 5 tickets to a movie is " +ticketPrice+ " PKR. <br> <br>"  )
var table=4
table*=1
document.write("4 x 1 = " +table+ "<br>")
var table2=4
table2*=2
document.write("4 x 2 = " +table2+ "<br>")
var table3=4
table3*=3
document.write("4 x 3 = " +table3+ "<br>")
var table4=4
table4*=4
document.write("4 x 4 = " +table4+ "<br>")
var table5=4
table5*=5
document.write("4 x 5 = " +table5+ "<br>")
var table6=4
table6*=6
document.write("4 x 6 = " +table6+ "<br>")
var table7=4
table7*=7
document.write("4 x 7 = " +table7+ "<br>")
var table8=4
table8*=8
document.write("4 x 8 = " +table8+ "<br>")
var table9=4
table9*=9
document.write("4 x 9 = " +table9+ "<br>")
var table10=4
table10*=10
document.write("4 x 10 = " +table10+ "<br> <br>")
var celsius = 12;
var fahrenheit = (celsius * 9 / 5) + 32;
document.write(celsius + "°C is " + fahrenheit + "°F" + "<br>")

var fahrenheit2 = 68;
var celsius2 = (fahrenheit2 - 32) * 5 / 9;
document.write(fahrenheit2 + "°F is " + celsius2 + "°C" + "<br>")
var price1=560
var price2=200
var quantity1=2
var quantity2=5
var shipping=150
var total=(price1 * quantity1) + (price2 * quantity2) +shipping
document.write("<h1>Shopping Cart</h1>")
document.write("Price of item 1 is " +price1+ "<br>")
document.write("Quantity of item 1 is " +quantity1+ "<br>")
document.write("Price of item 2 is " +price2+ "<br>")
document.write("Quantity of item 2 is " +quantity2+ "<br>")
document.write("Shipping Charges " +shipping+ "<br> <br>")
document.write("Total cost of your order is " +total+ "<br> <br>")
var marks=1200
var obt=900
var per=(obt/marks)*100
document.write("<h1>Marks Sheet</h1>")
document.write("Total marks: " +marks+ "<br>")
document.write("Obtained marks: " +obt+ "<br>")
document.write("Percentage: " +per+ "% <br><br>")
var currency=(104 * 10)+(28 * 25)
document.write("<h1>Currency in PKR</h1>")
document.write("Total currency in PKR is: "+currency+ "<br> <br>")
var maths=4 + 5 * 10 / 2
alert(maths)
var currentYear=2026
var birthYear=2005
var age1=currentYear - birthYear
var age2=age1 + 1
document.write("<h1>The Age Calculator</h1>")
document.write("Current Year: " +currentYear+ "<br>")
document.write("Birth Year: " +birthYear+ "<br> <br>")
document.write("They are either " +age1+ " or " +age2+ " years old. <br> <br>")
var radius=12
var circumference=(2 * 3.142 * 12)
var area=(3.142 * 12**2)
document.write("<h1>The Geometrizer</h1>")
document.write("Radius of a circle:" +radius+ "<br>")
document.write("The circumference is:" +circumference+ "<br>")
document.write("The area is :" +area+ "<br> <br>")
var a = 10;

document.write("Result: <br>");
document.write("The value of a is: " + a + "<br>")
document.write("........................................ <br><br>")

document.write("The value of ++a is: " + (++a) + "<br>")
document.write("Now the value of a is: " + a + "<br><br>")

document.write("The value of a++ is: " + (a++) + "<br>")
document.write("Now the value of a is: " + a + "<br><br>")

document.write("The value of --a is: " + (--a) + "<br>")
document.write("Now the value of a is: " + a + "<br><br>")

document.write("The value of a-- is: " + (a--) + "<br>")
document.write("Now the value of a is: " + a + "<br><br>")

var a = 2, b = 1;
var result = --a - --b + ++b + b--

document.write("a is " + a + "<br>")
document.write("b is " + b + "<br>")
document.write("result is " + result)

var favoriteSnack = "Oreo biscuits"
var currentAge = 15
var maxAge = 85
var amountPerDay = 2

var totalNeeded = (maxAge - currentAge) * amountPerDay;

document.write("<h1>The Lifetime Supply Calculator</h1>")
document.write("Favorite Snack: " + favoriteSnack + "<br>")
document.write("Current Age: " + currentAge + "<br>")
document.write("Estimated Maximum Age: " + maxAge + "<br>")
document.write("Amount of snacks per day: " + amountPerDay + "<br><br>")
document.write("You will need " + totalNeeded + " " + favoriteSnack + " to last you until the ripe old age of " + maxAge+ "<br> <br>")

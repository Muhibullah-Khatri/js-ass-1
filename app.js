// addition

var num1 = 37;
var num2 = 25;
document.write(num1 +'+'+ num2 + ' is' + '<br>' );
var result1 = (num1+num2);
document.write(result1 + '<br>' + '<br>' );

// substract

document.write(num1 +'-'+ num2 + ' is' + '<br>' );
var result2 = (num1-num2);
document.write(result2 + '<br>'  + '<br>' );

// multiply

document.write(num1 +' multiply by '+ num2 + ' is' + '<br>' );
var result3 = (num1*num2 + '<br>'  + '<br>');
document.write(result3);

// division

document.write(num1 +' divided by '+ num2 + ' is' + '<br>' );
var result4 = (num1/num2);
document.write(result4 + '<br>'  + '<br>' );

// remainder

document.write( 'Remainder of dividing ' + num1 +' by '+ num2 + ' is' + '<br>' );
var result5 = (num1 % num2);
document.write(result5 + '<br>'  + '<br>' + '<br>'  + '<br>');

// decleration
document.write('<h1>Decleration</h1>')

var number ='undifined';
document.write("Value after variable declaration is: " + number + '<br>'  + '<br>');

var num = 3;
document.write('Initial value ' + num  + '<br>'  + '<br>')

// increment

document.write('Value of increment is ' + ++num  + '<br>'  + '<br>')

// addition

var numb =(num + 7)
document.write('Value after addition is ' + numb  + '<br>'  + '<br>')

// decrement

document.write('Value of decrement is ' + --numb  + '<br>'  + '<br>')

// divided by 3

var last =(10 % 3)
document.write('The remainder is ' + last + '<br>'  + '<br>' + '<br>'  + '<br>')

// movie tickets

document.write('<h1>Tickets</h1>')

var ticket=400;
var totalTicket=(5*ticket)
document.write('Total cost to buy 5 tickets to a movie is ' + totalTicket + 'PKR' + '<br>'  + '<br>' + '<br>'  + '<br>')



var table=10;
document.write('<h1>Multiplication of table 10</h1> ' + '<br>'  + '<br>');

document.write(table + " x 1 = " + (table * 1) + "<br>");
document.write(table + " x 2 = " + (table * 2) + "<br>");
document.write(table + " x 3 = " + (table * 3) + "<br>");
document.write(table + " x 4 = " + (table * 4) + "<br>");
document.write(table + " x 5 = " + (table * 5) + "<br>");
document.write(table + " x 6 = " + (table * 6) + "<br>");
document.write(table + " x 7 = " + (table * 7) + "<br>");
document.write(table + " x 8 = " + (table * 8) + "<br>");
document.write(table + " x 9 = " + (table * 9) + "<br>");
document.write(table + " x 10 = " + (table * 10) + "<br>" + "<br>" + "<br>" + "<br>");

// C and F
document.write('<h1>Calsius & fahrenheit</h1>')
var c=12;
var f=(c * 9/5) + 32;
document.write(c + "°C is " + f + "°F" + "<br>")

var fahrenheit= 68;
var celsius= (fahrenheit - 32) * 5/9;

document.write(fahrenheit + "°F is " + celsius + "°C" + "<br>" + "<br>" + "<br>" + "<br>");

// shopping cart

document.write("<h1> Shopping Cart </h1>")

var item1Price = 650;
var item2Price = 100;

var item1Qty = 3;
var item2Qty = 7;

var shippingCharges = 100;

var totalCost = (item1Price * item1Qty) + (item2Price * item2Qty) + shippingCharges;

document.write('Price of Item 1 is ' + item1Price + ' PKR<br>');
document.write('Quantity of Item 1 is ' + item1Qty  +'<br>' +'<br>');

document.write('Price of Item 2 is ' + item2Price + ' PKR' +'<br>');
document.write('Quantity of Item 2 is ' + item2Qty  +'<br>' +'<br>');

document.write('Shipping Charges: ' + shippingCharges + ' PKR' +'<br>' +'<br>');

document.write('Total Cost of your order is: ' + totalCost + ' PKR' +'<br>' +'<br>' +'<br>' +'<br>');


// mark sheet

document.write("<h1> Mark Sheet </h1>")

var tMarks=1200;
var oMarks=900;
var p=(oMarks / tMarks) * 100;

document.write('Total marks : ' + tMarks +'<br>')
document.write('Obtained marks : ' + oMarks +'<br>')
document.write('Percentage : ' + p +'%' +'<br>' +'<br>' +'<br>' +'<br>')


// pkr

var usdTopkr = 104;
var riyalTopkr = 28;

var totalPKR = (10 * usdTopkr) + (25 * riyalTopkr);

document.write('<h1>Currency in PKR</h1><br>');
document.write('Total Currency in PKR: ' + totalPKR + ' PKR' +'<br>'  +'<br>'  +'<br>'  +'<br>' );

// single line

var number =10 
var result = ((number + 5) * 10) / 2; 
document.write(result)


// age calculator

var cYear=2025;
var bYear=2009

var age1= (cYear-bYear);
var age2= '15';

document.write('<h1> THE AGE CALCULATOR</h1>')
document.write('Current Year : ' +cYear +'<br>' )
document.write('Birth Year : ' +bYear  +'<br>' +'<br>')
document.write('They are either '+ age1 +' or ' + age2 +' years old' +'<br>' +'<br>' +'<br>' +'<br>')


// Circle Calculator

var radius = 12;

var circle = 2 * Math.PI * radius;
var area = Math.PI * radius * radius;


document.write('<h1>Circle Calculator</h1>');
document.write('Radius of Circle: ' + radius + '<br>');
document.write('Circumference of Circle: ' + circle + '<br>'); 
document.write('Area of Circle: ' + area + '<br>' + '<br>' + '<br>' + '<br>');



// value of a
document.write('<h1>The value of A</h1>')

var a = 10;
// var a2= ++a;
// var a3= a2++;

document.write('Result' + '<br>')
document.write('The value of a is: ' +a + '<br>')
document.write('....................................' + '<br>' + '<br>')

document.write('The value of ++a is: '+ (++a) + '<br>')
document.write('Now the value of a is: ' + a  + '<br>' + '<br>')


document.write('The value of a++ is: '+ (a++) + '<br>')
document.write('Now the value of a is: ' + a   + '<br>' + '<br>')

// var a6=10;
// var a4=--a2;
// var a5=a2--;

document.write('The value of --a is: '+ (--a) + '<br>')
document.write('Now the value of a is: ' + a  + '<br>' + '<br>')


document.write('The value of a-- is: '+ (a--) + '<br>')
document.write('Now the value of a is: ' + a  + '<br>' + '<br>')

// A,B &Result 

document.write('<h1>A,B &Result </h1>')

var a = 2, b = 1;

var result = --a - --b + ++b + b--;

a = 2; 
b = 1;

document.write("--a = " + (--a) + "<br><br>");

a = 2; b = 1;
document.write("--a - --b = " + (--a - --b) + "<br><br>");

a = 2; b = 1;
document.write("--a - --b + ++b = " + (--a - --b + ++b) + "<br><br>");

a = 2; b = 1;
document.write("--a - --b + ++b + b-- = " + (--a - --b + ++b + b--) + "<br>" + "<br>" + "<br>" + "<br>");


document.write("a is " + a + "<br>");
document.write("b is " + b + "<br>");
document.write("result is " + result + "<br><br>");


// lifetime supply calculator

var favSnacks ='Lays';
var cAge ='15';
var mAge ='80';
var amount ='30';
var total =((mAge - cAge) *365)

document.write('<h1> The Life Time Supply Calculator </h1>' + "<br>" + "<br>")
document.write('Fav Snack : ' +favSnacks + "<br>")
document.write('Current Age : ' + cAge + "<br>")
document.write('Estimated Maximum Age : '+ mAge + "<br>")
document.write('A,ount Of Snacks Per Day : '+ amount + "<br>" + "<br>")
document.write('You will need to '+ total + ' last you until the ripe old age of '+ mAge + "<br>")

document.write('<h2 style="text-align: center;" >END</h2>')
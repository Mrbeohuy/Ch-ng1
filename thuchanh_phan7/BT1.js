var a = parseFloat(prompt("Nhap so a = "));
var b = parseFloat(prompt("Nhap so b = "));
if (a % b == 0) {
    alert("so " + a + " la boi so cua " + b);
} else {
    alert("so " + a + " khong la boi so cua " + b);
}

let inputWidth;
let inputHeight;
inputWidth = prompt("Enter the width");
inputHeight = prompt("Enter the height");

let width = parseInt(inputWidth);
let height = parseInt(inputHeight);
let area = width * height;
document.write("The area is: " + area);
document.write("</br>");

// BT1
var Physics = parseFloat(prompt("Enter subject Physics:  "));
var Chemistry = parseFloat(prompt("Enter subject Chemistry:  "));
var Biology = parseFloat(prompt("Enter subject Biology:  "));
var Average = (Physics + Chemistry + Biology) / 3;
var sum = Physics + Chemistry + Biology;

if (0 < Physics <= 10 && 0 < Chemistry <= 10 && 0 < Biology <= 10) {
    document.write("Average = " + Average.toFixed(2));
    document.write("</br>");
    document.write("sum = " + sum.toFixed(2));
    document.write("</br>");
} else {
    document.write("Please enter valid scores between 0 and 10.");
    document.write("</br>");
}

//BT2
var Celsius = parseFloat(prompt("Enter Celsius: "));
var Fahrenheit;
Fahrenheit = (Celsius * 9) / 5 + 32;
document.write("Fahrenheit = " + Fahrenheit.toFixed(2));
document.write("</br>");

//BT3
var Radius = parseFloat(prompt("Enter Radius"));
var Area = parseFloat(Math.PI * Math.pow(Radius, 2));
document.write("Area = " + Area.toFixed(2));
document.write("</br>");

//BT4
var Radius = parseFloat(prompt("Enter Radius"));
var Circumference = parseFloat(2 * Math.PI * Radius);
document.write("Circumference = " + Circumference.toFixed(2));




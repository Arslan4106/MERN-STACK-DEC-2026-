// write a program to calculate your grade using if else statement
// let marks = prompt("Enter Your Marks");
let marks = 99;
if (marks >= 90 && marks <= 100) {
  console.log("Your Grade is A+");
} else if (marks >= 80 && marks < 90) {
  console.log("Your grade is A");
} else if (marks >= 70 && marks < 80) {
  console.log("Your grade is B+");
} else if (marks >= 60 && marks < 70) {
  console.log("Your Grade is B");
} else if (marks >= 50 && marks < 60) {
  console.log("Your grade is C");
} else {
  console.log("You are Fail");
}
// if (condition) {
//   statment;
// } else if (condition) {
//   statment;
// } else if (condition) {
//   statment;
// } else {
//   statement;
// }

// Ternary Operator
// write a program to find the greater number between two numbers
let num1 = 66;
let num2 = 60;
num1 > num2 ? console.log("num1 is greater") : console.log("num2 is greater");

let age = 12;
age >= 18 ? console.log("You are Adult") : console.log("You are not Adult");

// Switch Statement
let day = 8;
switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  case 6:
    console.log("Saturday");
    break;
  case 7:
    console.log("Sunday");
    break;
  default:
    console.log("Please Enter the Correct Number between 1 & 7");
}

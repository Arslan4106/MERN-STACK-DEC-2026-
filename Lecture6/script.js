// Typeof Operator
let num1 = 34;
let firstName = "Jonas";
let hasDrivingLicense = true;
console.log(num1, typeof num1);
console.log(firstName, typeof firstName);
console.log(hasDrivingLicense, typeof hasDrivingLicense);

// Type Conversion
// let marks = Number(prompt("Enter Your Marks"));
// console.log(marks, typeof marks);
let num2 = Number("56");
console.log(num2, typeof num2);

// String Concatenation
console.log(78 + "90");
let myfirstName = "imran";
let mylastName = "Khan";
console.log(myfirstName + " " + mylastName);
let firstJob = "MERN STACK Developer";
let age = 26;
let currentJob = "MERN STACK TRAINER";
const mydetails =
  "I am " +
  " " +
  myfirstName +
  " " +
  mylastName +
  "." +
  " " +
  "And I am" +
  " " +
  age +
  " " +
  "years old " +
  " " +
  currentJob +
  " " +
  "And My first Job was" +
  " " +
  firstJob;
console.log(mydetails);
// Tempalte Literals
const myDetails = `I am ${myfirstName} ${mylastName}. And I am ${age} years old ${currentJob} And my first Job was ${firstJob}`;
console.log(myDetails);

// Type Coercion: Javascript converts one data type to another data type automatically, where it is neccessary.
console.log(34 + "66");
console.log("66" - 36);
console.log("2" * 5);
console.log("4" / 2);

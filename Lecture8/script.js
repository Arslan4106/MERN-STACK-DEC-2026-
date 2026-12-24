// Functions in JS
// function: function is a piece of code which return a value or give us a output.
// why we use function: to reduce no of code lines
// Builtin function: already exist in a language
// e.g console.log(), math.random()
// User defined function:
// fucntion index(), function myDetails()
function logger() {
  console.log("I am a MERN STACK Developer");
}
logger(); // calling the function, returning the function, invoking the function
logger();
logger();
logger();

// write a function to calculate the average of three numbers
function average(num1, num2, num3) {
  // parameters: num1, num2, num3
  let sum = num1 + num2 + num3;
  let avg = sum / 3;
  console.log("The average of three numbers is:", avg);
}
average(20, 10, 30); // Arguments
average(10, 10, 10);
average(40, 70, 90);

// functions, parameters, aruguments, function calling

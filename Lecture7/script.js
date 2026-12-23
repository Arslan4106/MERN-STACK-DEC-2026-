// Truthy and Falsy Values:
// Falsy Values: Falsy values are the values which are not false itself, but they become false when they are converted into boolean.
// There are six falsy values: 0, null, NaN, "", undefined, false
console.log(Boolean(0));
console.log(Boolean(null));
console.log(Boolean(NaN));
console.log(Boolean(""));
console.log(Boolean(undefined));
// Truthy Values: Truthy Values are the Values which are not true itself, but they become true when they are converted into boolean.
console.log(Boolean(45));

let money = 0;
console.log(typeof money);
if (money) {
  console.log("You have Enough Money to Spend");
} else {
  console.log("You does not have enough money to spend");
}

// Loops in JS
// for (initilization; condition; increment / decrement)
for (let i = 1; i <= 100; i++) {
  console.log(i);
}

// Write a program to calculate the even numbers between 1 & 100
console.log("Even Numbers b/w 1 & 100");
for (let i = 2; i < 100; i += 2) {
  // i = i + 2
  console.log(i);
}

// Write a program to calculate the odd numbers between 1 & 100
console.log("Odd Numbers b/w 1 & 100");
for (let i = 1; i < 100; i += 2) {
  console.log(i);
}

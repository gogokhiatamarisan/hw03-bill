// Assignment 3 - Bill
// Convert billText from string to number
const billText = "165";
const bill = Number(billText);
console.log("Bill:", bill);
// Split the bill between 3 friends
const friends3 = 3;
const leftover3 = bill % friends3;
const perPerson3 = (bill - leftover3) / friends3;
console.log("3 friends:");
console.log("Per person:", perPerson3);
console.log("Leftover:", leftover3);
// Split the bill between 4 friends
const friends4 = 4;
const leftover4 = bill % friends4;
const perPerson4 = (bill - leftover4) / friends4;
console.log("4 friends:");
console.log("Per person:", perPerson4);
console.log("Leftover:", leftover4);
// Check if the bill is even or odd
console.log("Is even:", bill % 2 === 0);
// Strict equality check
console.log("Is bill 165:", bill === 165);
// Check two conditions using &&
console.log("Valid bill:", bill > 0 && bill < 1000);
// Number("ten") returns NaN because "ten" is not a valid number
const invalidNumber = Number("ten");
console.log("Invalid number:", invalidNumber);
console.log("Is NaN:", Number.isNaN(invalidNumber));
